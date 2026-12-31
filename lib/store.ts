import fs from 'fs'
import path from 'path'
import { ObjectId } from 'mongodb'
import { products as defaultProducts, Product } from './data'
import {
  getProductsCollection,
  getSettingsCollection,
  getWaitlistCollection,
  getOrdersCollection,
} from './mongodb'

export interface SiteSettings {
  active: boolean
  bypassPassword: string
  countdownTarget: string
  audioPath: string
  lockVersion: number
  lockTitle?: string
  lockMessage?: string
}

export interface WaitlistSignup {
  _id: string
  firstName: string
  email: string
  phoneNumber: string
  joinedAt: string
}

export interface OrderRecord {
  _id: string
  reference?: string
  fullName: string
  phone: string
  email: string
  address: string
  location?: string
  items?: any[]
  total?: number
  status: string
  createdAt: string
}

export interface StoredProduct extends Product {
  _id?: string
  order?: number
  createdAt?: string
  updatedAt?: string
}

interface LocalStoreData {
  products: StoredProduct[]
  settings: SiteSettings
  waitlist: WaitlistSignup[]
  orders: OrderRecord[]
}

const STORE_FILE = path.join(process.cwd(), '.mahide-store.json')

const hasMongo = () => Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0)

function createDefaultSettings(): SiteSettings {
  return {
    active: false,
    bypassPassword: 'admin',
    countdownTarget: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    audioPath: '/bg_track.mp3',
    lockVersion: 1,
    lockTitle: 'DROP LOCKED',
    lockMessage: 'Our next drop is currently locked. Join the waitlist or enter your access password.',
  }
}

function createInitialProducts(): StoredProduct[] {
  const now = new Date().toISOString()
  return defaultProducts.map((p, index) => ({
    ...p,
    _id: p.id,
    order: index,
    createdAt: now,
    updatedAt: now,
  }))
}

function readLocalStore(): LocalStoreData {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, 'utf8')
      const parsed = JSON.parse(raw)
      return {
        products: Array.isArray(parsed.products) && parsed.products.length > 0
          ? parsed.products
          : createInitialProducts(),
        settings: { ...createDefaultSettings(), ...(parsed.settings || {}) },
        waitlist: Array.isArray(parsed.waitlist) ? parsed.waitlist : [],
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      }
    }
  } catch (err) {
    console.error('Failed to read local store:', err)
  }
  const initial: LocalStoreData = {
    products: createInitialProducts(),
    settings: createDefaultSettings(),
    waitlist: [],
    orders: [],
  }
  writeLocalStore(initial)
  return initial
}

function writeLocalStore(data: LocalStoreData) {
  try {
    fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2), 'utf8')
  } catch (err) {
    console.error('Failed to write local store:', err)
  }
}

function sortProducts(list: StoredProduct[]): StoredProduct[] {
  return [...list].sort((a, b) => {
    const oa = typeof a.order === 'number' ? a.order : Number.MAX_SAFE_INTEGER
    const ob = typeof b.order === 'number' ? b.order : Number.MAX_SAFE_INTEGER
    return oa - ob
  })
}

export async function getAllProducts(): Promise<StoredProduct[]> {
  if (hasMongo()) {
    try {
      const collection = await getProductsCollection()
      let dbProducts = await collection.find({}).toArray()
      if (!dbProducts || dbProducts.length === 0) {
        const seeded = createInitialProducts().map(({ _id, ...rest }) => ({
          ...rest,
          createdAt: new Date(),
          updatedAt: new Date(),
        }))
        await collection.insertMany(seeded as any[])
        dbProducts = await collection.find({}).toArray()
      }
      return sortProducts(
        dbProducts.map((p: any) => ({
          ...p,
          _id: p._id?.toString?.() ?? p.id,
        }))
      )
    } catch (err) {
      console.error('MongoDB getAllProducts failed, using local store:', err)
    }
  }
  const store = readLocalStore()
  return sortProducts(store.products)
}

export async function getProduct(idOrObjectId: string): Promise<StoredProduct | null> {
  if (hasMongo()) {
    try {
      const collection = await getProductsCollection()
      let doc = await collection.findOne({ id: idOrObjectId })
      if (!doc) {
        try {
          doc = await collection.findOne({ _id: new ObjectId(idOrObjectId) })
        } catch {
          // ignore invalid ObjectId
        }
      }
      if (doc) {
        return { ...(doc as any), _id: doc._id.toString() }
      }
    } catch (err) {
      console.error('MongoDB getProduct failed, using local store:', err)
    }
  }
  const store = readLocalStore()
  return (
    store.products.find((p) => p.id === idOrObjectId || p._id === idOrObjectId) || null
  )
}

export async function createProduct(data: Partial<StoredProduct>): Promise<StoredProduct> {
  const now = new Date().toISOString()
  const productId = (data.id || `product-${Date.now()}`).trim()

  if (hasMongo()) {
    try {
      const collection = await getProductsCollection()
      const count = await collection.countDocuments()
      const doc = {
        ...data,
        id: productId,
        order: typeof data.order === 'number' ? data.order : count,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      const result = await collection.insertOne(doc as any)
      return { ...doc, _id: result.insertedId.toString(), createdAt: now, updatedAt: now } as StoredProduct
    } catch (err) {
      console.error('MongoDB createProduct failed, using local store:', err)
    }
  }

  const store = readLocalStore()
  const newProduct: StoredProduct = {
    id: productId,
    _id: productId,
    name: data.name || 'Untitled Product',
    price: data.price ?? '',
    image: data.image || '/placeholder.svg',
    images: data.images || (data.image ? [data.image] : []),
    colorImages: data.colorImages,
    description: data.description || '',
    sizes: data.sizes || [],
    colors: data.colors || [],
    material: data.material || '',
    careInstructions: data.careInstructions || [],
    featured: Boolean(data.featured),
    category: data.category || 't-shirts',
    availability: data.availability || 'in_stock',
    archiveNote: data.archiveNote,
    order: typeof data.order === 'number' ? data.order : store.products.length,
    createdAt: now,
    updatedAt: now,
  }
  store.products.unshift({ ...newProduct, order: -1 })
  // Normalize order indices
  store.products = store.products.map((p, idx) => ({ ...p, order: idx }))
  writeLocalStore(store)
  return newProduct
}

export async function updateProduct(
  idOrObjectId: string,
  updates: Partial<StoredProduct>
): Promise<StoredProduct | null> {
  const { _id, ...cleanUpdates } = updates as any
  const now = new Date().toISOString()

  if (hasMongo()) {
    try {
      const collection = await getProductsCollection()
      let query: any = { id: idOrObjectId }
      try {
        query = { $or: [{ _id: new ObjectId(idOrObjectId) }, { id: idOrObjectId }] }
      } catch {
        query = { id: idOrObjectId }
      }
      const result = await collection.findOneAndUpdate(
        query,
        { $set: { ...cleanUpdates, updatedAt: new Date() } },
        { returnDocument: 'after' }
      )
      if (result) {
        return { ...(result as any), _id: result._id.toString() }
      }
      return null
    } catch (err) {
      console.error('MongoDB updateProduct failed, using local store:', err)
    }
  }

  const store = readLocalStore()
  const idx = store.products.findIndex(
    (p) => p._id === idOrObjectId || p.id === idOrObjectId
  )
  if (idx === -1) return null

  store.products[idx] = {
    ...store.products[idx],
    ...cleanUpdates,
    updatedAt: now,
  }
  writeLocalStore(store)
  return store.products[idx]
}

export async function deleteProduct(idOrObjectId: string): Promise<boolean> {
  if (hasMongo()) {
    try {
      const collection = await getProductsCollection()
      let query: any = { id: idOrObjectId }
      try {
        query = { $or: [{ _id: new ObjectId(idOrObjectId) }, { id: idOrObjectId }] }
      } catch {
        query = { id: idOrObjectId }
      }
      const result = await collection.deleteOne(query)
      return result.deletedCount > 0
    } catch (err) {
      console.error('MongoDB deleteProduct failed, using local store:', err)
    }
  }

  const store = readLocalStore()
  const prevLen = store.products.length
  store.products = store.products.filter(
    (p) => p._id !== idOrObjectId && p.id !== idOrObjectId
  )
  if (store.products.length === prevLen) return false
  writeLocalStore(store)
  return true
}

export async function syncCatalogFromDefault(): Promise<StoredProduct[]> {
  const initial = createInitialProducts()
  if (hasMongo()) {
    try {
      const collection = await getProductsCollection()
      await collection.deleteMany({})
      await collection.insertMany(
        initial.map(({ _id, ...rest }) => ({
          ...rest,
          createdAt: new Date(),
          updatedAt: new Date(),
        })) as any[]
      )
      return getAllProducts()
    } catch (err) {
      console.error('MongoDB syncCatalogFromDefault failed, using local store:', err)
    }
  }

  const store = readLocalStore()
  store.products = initial
  writeLocalStore(store)
  return initial
}

export async function getSettings(): Promise<SiteSettings> {
  if (hasMongo()) {
    try {
      const collection = await getSettingsCollection()
      let doc: any = await collection.findOne({ _id: 'waitlist' as any })
      if (!doc) {
        const defaults = createDefaultSettings()
        await collection.insertOne({ _id: 'waitlist' as any, ...defaults, createdAt: new Date(), updatedAt: new Date() })
        return defaults
      }
      return {
        ...createDefaultSettings(),
        active: Boolean(doc.active),
        bypassPassword: doc.bypassPassword || 'admin',
        countdownTarget: doc.countdownTarget || createDefaultSettings().countdownTarget,
        audioPath: doc.audioPath || '/bg_track.mp3',
        lockVersion: typeof doc.lockVersion === 'number' ? doc.lockVersion : 1,
        lockTitle: doc.lockTitle || 'DROP LOCKED',
        lockMessage: doc.lockMessage || createDefaultSettings().lockMessage,
      }
    } catch (err) {
      console.error('MongoDB getSettings failed, using local store:', err)
    }
  }

  const store = readLocalStore()
  return store.settings
}

export async function updateSettings(updates: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = await getSettings()
  const shouldBumpLockVersion =
    (typeof updates.active === 'boolean' && updates.active !== current.active && updates.active) ||
    (typeof updates.bypassPassword === 'string' && updates.bypassPassword !== current.bypassPassword)

  const nextSettings: SiteSettings = {
    ...current,
    ...updates,
    bypassPassword:
      typeof updates.bypassPassword === 'string' && updates.bypassPassword.trim()
        ? updates.bypassPassword.trim()
        : current.bypassPassword || 'admin',
    audioPath: updates.audioPath || current.audioPath || '/bg_track.mp3',
    lockVersion: shouldBumpLockVersion ? (current.lockVersion || 1) + 1 : current.lockVersion || 1,
  }

  if (hasMongo()) {
    try {
      const collection = await getSettingsCollection()
      await collection.updateOne(
        { _id: 'waitlist' as any },
        { $set: { ...nextSettings, updatedAt: new Date() } },
        { upsert: true }
      )
      return nextSettings
    } catch (err) {
      console.error('MongoDB updateSettings failed, using local store:', err)
    }
  }

  const store = readLocalStore()
  store.settings = nextSettings
  writeLocalStore(store)
  return nextSettings
}

export async function getWaitlistSignups(): Promise<WaitlistSignup[]> {
  if (hasMongo()) {
    try {
      const collection = await getWaitlistCollection()
      const docs = await collection.find({}).sort({ joinedAt: -1 }).toArray()
      return docs.map((d: any) => ({
        _id: d._id.toString(),
        firstName: d.firstName,
        email: d.email,
        phoneNumber: d.phoneNumber,
        joinedAt: d.joinedAt instanceof Date ? d.joinedAt.toISOString() : String(d.joinedAt),
      }))
    } catch (err) {
      console.error('MongoDB getWaitlistSignups failed, using local store:', err)
    }
  }
  const store = readLocalStore()
  return [...store.waitlist].sort(
    (a, b) => new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime()
  )
}

export async function addWaitlistSignup(input: {
  firstName: string
  email: string
  phoneNumber: string
}): Promise<{ ok: true; signup: WaitlistSignup } | { ok: false; error: string }> {
  const emailLower = input.email.trim().toLowerCase()
  const now = new Date().toISOString()

  if (hasMongo()) {
    try {
      const collection = await getWaitlistCollection()
      const existing = await collection.findOne({ email: emailLower })
      if (existing) {
        return { ok: false, error: 'You are already on the waitlist with this email address.' }
      }
      const doc = {
        firstName: input.firstName.trim(),
        email: emailLower,
        phoneNumber: input.phoneNumber.trim(),
        joinedAt: new Date(),
      }
      const result = await collection.insertOne(doc)
      return {
        ok: true,
        signup: { ...doc, _id: result.insertedId.toString(), joinedAt: now },
      }
    } catch (err) {
      console.error('MongoDB addWaitlistSignup failed, using local store:', err)
    }
  }

  const store = readLocalStore()
  if (store.waitlist.some((w) => w.email.toLowerCase() === emailLower)) {
    return { ok: false, error: 'You are already on the waitlist with this email address.' }
  }
  const signup: WaitlistSignup = {
    _id: `wl-${Date.now()}`,
    firstName: input.firstName.trim(),
    email: emailLower,
    phoneNumber: input.phoneNumber.trim(),
    joinedAt: now,
  }
  store.waitlist.unshift(signup)
  writeLocalStore(store)
  return { ok: true, signup }
}

export async function deleteWaitlistSignup(id: string | null, clearAll: boolean): Promise<boolean> {
  if (hasMongo()) {
    try {
      const collection = await getWaitlistCollection()
      if (clearAll) {
        await collection.deleteMany({})
        return true
      }
      if (!id) return false
      let query: any = { _id: id }
      try {
        query = { _id: new ObjectId(id) }
      } catch {
        query = { _id: id }
      }
      const res = await collection.deleteOne(query)
      return res.deletedCount > 0
    } catch (err) {
      console.error('MongoDB deleteWaitlistSignup failed, using local store:', err)
    }
  }

  const store = readLocalStore()
  if (clearAll) {
    store.waitlist = []
    writeLocalStore(store)
    return true
  }
  if (!id) return false
  const prevLen = store.waitlist.length
  store.waitlist = store.waitlist.filter((w) => w._id !== id)
  if (store.waitlist.length === prevLen) return false
  writeLocalStore(store)
  return true
}

export async function getOrders(): Promise<OrderRecord[]> {
  if (hasMongo()) {
    try {
      const collection = await getOrdersCollection()
      const docs = await collection.find({}).sort({ createdAt: -1 }).toArray()
      return docs.map((d: any) => ({
        ...d,
        _id: d._id.toString(),
        createdAt: d.createdAt instanceof Date ? d.createdAt.toISOString() : String(d.createdAt),
      }))
    } catch (err) {
      console.error('MongoDB getOrders failed, using local store:', err)
    }
  }

  const store = readLocalStore()
  return [...store.orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

export async function addOrder(orderData: Record<string, any>): Promise<OrderRecord> {
  const now = new Date().toISOString()
  if (hasMongo()) {
    try {
      const collection = await getOrdersCollection()
      const doc = { ...orderData, status: 'paid', createdAt: new Date() }
      const result = await collection.insertOne(doc)
      return { ...orderData, _id: result.insertedId.toString(), status: 'paid', createdAt: now } as OrderRecord
    } catch (err) {
      console.error('MongoDB addOrder failed, using local store:', err)
    }
  }

  const store = readLocalStore()
  const record: OrderRecord = {
    ...(orderData as any),
    _id: `ord-${Date.now()}`,
    status: 'paid',
    createdAt: now,
  }
  store.orders.unshift(record)
  writeLocalStore(store)
  return record
}
