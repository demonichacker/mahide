import { NextRequest, NextResponse } from 'next/server'
import { getProduct } from '@/lib/store'

export const dynamic = 'force-dynamic'

interface Params {
  productId: string
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<Params> }
) {
  try {
    const { productId } = await params
    const product = await getProduct(productId)

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    return NextResponse.json(product)
  } catch (error) {
    console.error('Error fetching public single product:', error)
    return NextResponse.json(
      { error: 'Failed to fetch product details' },
      { status: 500 }
    )
  }
}
