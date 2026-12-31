const { MongoClient } = require('mongodb')
const dotenv = require('dotenv')

dotenv.config({ path: '.env.local' })

const MONGODB_URI = process.env.MONGODB_URI

// Products data - copy from data.ts
const products = [
  {
    id: "bloodline-short",
    name: "MAHIDE \"Bloodline\" Short",
    price: "₦20,000",
    compareAtPrice: "₦25,000",
    image: "/bloodline-short-front.png",
    images: [
      "/bloodline-short-front.png",
      "/bloodline-short-view1.png",
      "/bloodline-short-view2.png",
      "/bloodline-short-view3.png",
    ],
    colorImages: {
      "Black/Red": [
        "/bloodline-short-front.png",
        "/bloodline-short-view1.png",
        "/bloodline-short-view2.png",
        "/bloodline-short-view3.png",
      ],
    },
    description:
      "The MAHIDE \"Bloodline\" Mesh Short — breathable black athletic mesh construction accented with crimson tribal side panels, striped rib-knit hem, MAHIDE court emblem patch, and detailed 'REPUBLIC OF MAHIDE' crown crest embroidery.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black/Red"],
    material: "100% Heavyweight Breathable Athletic Mesh",
    careInstructions: [
      "Machine wash cold gentle cycle",
      "Wash inside out",
      "Do not bleach",
      "Hang dry",
    ],
    featured: true,
    category: "shorts",
    availability: "in_stock",
  },
  {
    id: "bloodline-beanie",
    name: "MAHIDE \"Bloodline\" Beanie",
    price: "₦13,000",
    compareAtPrice: "₦15,000",
    image: "/bloodline-beanie.png",
    images: ["/bloodline-beanie.png"],
    colorImages: {
      "Black": ["/bloodline-beanie.png"],
    },
    description:
      "The MAHIDE \"Bloodline\" Beanie — black ribbed-knit cuff beanie embellished with scattered crystal rhinestones and bold crimson gothic 'MAHIDE' embroidery.",
    sizes: ["One Size"],
    colors: ["Black"],
    material: "100% Soft-Knit Acrylic",
    careInstructions: [
      "Spot clean or hand wash cold gently",
      "Do not wring or twist",
      "Lay flat to dry",
      "Do not iron",
    ],
    featured: true,
    category: "accessories",
    availability: "in_stock",
  },
  {
    id: "mahide-swag-tee",
    name: "MAHIDE \"Swag\" Tee",
    price: "₦25,000",
    compareAtPrice: "₦30,000",
    image: "/Black MAHIDE Swag Graphic T-Shirt.png",
    images: ["/Black MAHIDE Swag Graphic T-Shirt.png"],
    colorImages: {
      "Black": ["/Black MAHIDE Swag Graphic T-Shirt.png"],
    },
    description:
      "The MAHIDE \"Swag\" Graphic Tee in Black — boxy heavyweight cotton silhouette featuring cracked-ink MAHIDE block typography with a crimson accent block, distressed halftone '#SWAG' graphic, and a woven red MAHIDE AUTHENTIC hem label.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    material: "100% Heavyweight Cotton",
    careInstructions: [
      "Machine wash cold inside out",
      "Do not bleach",
      "Hang dry in shade to preserve print",
      "Do not iron directly on graphics",
    ],
    featured: true,
    category: "t-shirts",
    availability: "in_stock",
  },
  {
    id: "essential-long-sleeve-black",
    name: "MAHIDE Essential Long Sleeve (Black)",
    price: "₦30,000",
    compareAtPrice: "₦35,000",
    image: "/essential-blacklong sleeves.png",
    images: ["/essential-blacklong sleeves.png"],
    colorImages: {
      "Black": ["/essential-blacklong sleeves.png"],
    },
    description:
      "The MAHIDE Essential Long Sleeve in Black — featuring the crimson Lion Flag graphic built from repeating MAHIDE stripe text, rampant lion crest, silver star border, and bold 'MAHIDE' wordmark on a relaxed raglan long-sleeve silhouette.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    material: "100% Heavyweight Cotton",
    careInstructions: [
      "Machine wash cold inside out",
      "Do not bleach",
      "Hang dry in shade to preserve print",
      "Do not iron directly on graphics",
    ],
    featured: true,
    category: "long-sleeves",
    availability: "in_stock",
  },
  {
    id: "essential-long-sleeve-white",
    name: "MAHIDE Essential Long Sleeve (White)",
    price: "₦30,000",
    compareAtPrice: "₦35,000",
    image: "/essential-white-long.png",
    images: ["/essential-white-long.png"],
    colorImages: {
      "White": ["/essential-white-long.png"],
    },
    description:
      "The MAHIDE Essential Long Sleeve in White — featuring the crimson Lion Flag graphic built from repeating MAHIDE stripe text, rampant lion crest, silver star border, and bold 'MAHIDE' wordmark on a relaxed raglan long-sleeve silhouette.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White"],
    material: "100% Heavyweight Cotton",
    careInstructions: [
      "Machine wash cold inside out",
      "Do not bleach",
      "Hang dry in shade to preserve print",
      "Do not iron directly on graphics",
    ],
    featured: true,
    category: "long-sleeves",
    availability: "in_stock",
  },
  {
    id: "swagalomo-tee-black",
    name: "MAHIDE \"Swagalomo\" Tee (Black)",
    price: "₦13,000",
    compareAtPrice: "₦15,000",
    image: "/swagolomo-black-tee.png",
    images: ["/swagolomo-black-tee.png"],
    colorImages: {
      "Black": ["/swagolomo-black-tee.png"],
    },
    description:
      "The MAHIDE \"Swagalomo\" Tee in Black — cut to an oversized boxy fit featuring bold distressed diagonal SWAGALOMO typography with signature red X eye accents.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    material: "100% Heavyweight Cotton",
    careInstructions: [
      "Machine wash cold inside out",
      "Do not bleach",
      "Hang dry in shade to preserve print",
      "Do not iron directly on graphics",
    ],
    featured: true,
    category: "t-shirts",
    availability: "in_stock",
  },
  {
    id: "swagalomo-tee-white",
    name: "MAHIDE \"Swagalomo\" Tee (White)",
    price: "₦13,000",
    compareAtPrice: "₦15,000",
    image: "/swagolomo-white-tee.png",
    images: ["/swagolomo-white-tee.png"],
    colorImages: {
      "White": ["/swagolomo-white-tee.png"],
    },
    description:
      "The MAHIDE \"Swagalomo\" Tee in White — cut to an oversized boxy fit featuring bold distressed diagonal SWAGALOMO typography with signature red X eye accents.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White"],
    material: "100% Heavyweight Cotton",
    careInstructions: [
      "Machine wash cold inside out",
      "Do not bleach",
      "Hang dry in shade to preserve print",
      "Do not iron directly on graphics",
    ],
    featured: true,
    category: "t-shirts",
    availability: "in_stock",
  },
  {
    id: "swagalomo-polo-black",
    name: "MAHIDE \"Swagalomo\" Polo (Black)",
    price: "",
    image: "/swagalomo-polo-black-front.png",
    images: ["/swagalomo-polo-black-front.png", "/swagalomo-polo-black-back.png"],
    colorImages: {
      "Black": ["/swagalomo-polo-black-front.png", "/swagalomo-polo-black-back.png"],
    },
    description:
      "The MAHIDE \"Swagalomo\" Polo in Black — detailed with red katakana 'マヒデ' and 'EST:MMXXIV' chest typography, embroidered emblem, sleeve '8' patch, side metal eyelets, diagonal distressed SWAGALOMO graphic, and bold '88' varsity back numerals.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    material: "100% Heavyweight Cotton Pique",
    careInstructions: [
      "Wash inside out with similar colors",
      "Do not iron directly on graphics",
      "Dry flat",
      "Machine wash cold gentle cycle",
    ],
    featured: true,
    category: "polos",
    availability: "archived",
    archiveNote: "Unreleased Sample · Vaulted Drop",
  },
  {
    id: "swagalomo-polo-white",
    name: "MAHIDE \"Swagalomo\" Polo (White)",
    price: "",
    image: "/swagalomo-polo-white-front.png",
    images: ["/swagalomo-polo-white-front.png", "/swagalomo-polo-white-back.png"],
    colorImages: {
      "White": ["/swagalomo-polo-white-front.png", "/swagalomo-polo-white-back.png"],
    },
    description:
      "The MAHIDE \"Swagalomo\" Polo in White — contrast black collar and sleeve cuffs paired with red katakana 'マヒデ' and 'EST:MMXXIV' chest typography, sleeve '8' patch, side metal eyelets, diagonal distressed SWAGALOMO graphic, and bold '88' varsity back numerals.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White"],
    material: "100% Heavyweight Cotton Pique",
    careInstructions: [
      "Wash inside out with similar colors",
      "Do not iron directly on graphics",
      "Dry flat",
      "Machine wash cold gentle cycle",
    ],
    featured: true,
    category: "polos",
    availability: "archived",
    archiveNote: "Unreleased Sample · Vaulted Drop",
  },
  {
    id: "jersey-polo-collection",
    name: "MAHIDE \"Motion\" Jersey Polo",
    price: "₦25,000",
    image: "/7F NEW.png",
    images: ["/7F NEW.png", "/7B NEW.png", "/8F NEW.png", "/8B NEW.png", "/9F NEW.png", "/9B NEW.png"],
    colorImages: {
      "Green": ["/7F NEW.png", "/7B NEW.png"],
      "Red": ["/8F NEW.png", "/8B NEW.png"],
      "Black": ["/9F NEW.png", "/9B NEW.png"],
    },
    description:
      "The MAHIDE Jersey Polo Collection — three distinct colorways (Green, Red, Black), one iconic silhouette. Features gold varsity graphics, compass star detailing, and signature MAHIDE block typography throughout. Available in Green, Red, and Black colorways.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Green", "Red", "Black"],
    material: "90% Cotton, 10% Recycled Polyester Ribbed Knit",
    careInstructions: [
      "Wash inside out with similar colors",
      "Do not iron directly on gold graphics",
      "Dry flat",
      "Machine wash cold gentle cycle",
    ],
    featured: true,
    category: "polos",
    availability: "out_of_stock",
  },
  {
    id: "essential-tee",
    name: "MAHIDE Essential Tee",
    price: "₦15,000",
    image: "/10F.jpg",
    images: ["/10F.jpg", "/essential-tee-white.png"],
    colorImages: {
      "Black": ["/10F.jpg"],
      "White": ["/essential-tee-white.png"],
    },
    description:
      "The MAHIDE Essential Tee — the same iconic Lion Flag design in two colourways. Featuring the crimson flag graphic built from repeating MAHIDE stripe text, rampant lion crest, silver star border, and bold 'MAHIDE' wordmark. Available in Black and White.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "White"],
    material: "100% Lightweight Cotton",
    careInstructions: [
      "Machine wash cold inside out",
      "Do not bleach",
      "Hang dry in shade to preserve print",
      "Do not iron directly on graphics",
    ],
    featured: true,
    category: "t-shirts",
    availability: "out_of_stock",
  },
]

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI not found in .env.local')
  process.exit(1)
}

async function migrateProducts() {
  const client = new MongoClient(MONGODB_URI)

  try {
    console.log('📦 Connecting to MongoDB...')
    await client.connect()
    const db = client.db('mahide')
    const collection = db.collection('products')

    console.log('🗑️  Clearing existing products...')
    await collection.deleteMany({})

    console.log('📤 Inserting products into database...')
    const result = await collection.insertMany(
      products.map((product) => ({
        ...product,
        createdAt: new Date(),
        updatedAt: new Date(),
      }))
    )

    console.log(`✅ Successfully migrated ${result.insertedCount} products!`)
    console.log('\n📊 Products added:')
    products.forEach((p) => {
      console.log(`  • ${p.name} (${p.id}) - ${p.availability}`)
    })

    console.log('\n🎉 Migration complete! Your admin panel is ready to use.')
    console.log('Visit http://localhost:3000/admin to manage products.')
  } catch (error) {
    console.error('❌ Migration failed:', error)
    process.exit(1)
  } finally {
    await client.close()
  }
}

migrateProducts()

