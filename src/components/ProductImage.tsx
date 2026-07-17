import type { ProductDetail } from '../types'

export default function ProductImage({ product }: { product: ProductDetail }) {
  return (
    <div className="flex items-start justify-center rounded-xl border border-slate-200 bg-white p-8">
      <img
        className="max-h-96 w-full object-contain"
        src={product.imgUrl}
        alt={`${product.brand} ${product.model}`}
      />
    </div>
  )
}
