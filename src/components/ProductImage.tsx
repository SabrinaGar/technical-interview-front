import type { ProductDetail } from '../types'
import Card from './Card'

export default function ProductImage({ product }: { product: ProductDetail }) {
  return (
    <Card className="flex h-96 items-center justify-center p-8">
      <img
        className="h-full w-full object-contain"
        src={product.imgUrl}
        alt={`${product.brand} ${product.model}`}
      />
    </Card>
  )
}
