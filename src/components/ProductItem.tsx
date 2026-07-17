import { Link } from 'react-router'
import type { Product } from '../types'
import { formatPrice } from '../utils/format'

export default function ProductItem({ product }: { product: Product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-1 flex-col rounded-xl border border-slate-200 bg-white p-4 text-inherit no-underline transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <div className="mb-3 overflow-hidden">
        <img
          className="aspect-3/4 w-full object-contain transition-transform duration-200 group-hover:scale-105"
          src={product.imgUrl}
          alt={`${product.brand} ${product.model}`}
          loading="lazy"
        />
      </div>
      <p className="text-[0.8125rem] tracking-wide text-slate-500 uppercase">{product.brand}</p>
      <h2 className="mt-0.5 mb-2 text-base font-semibold">{product.model}</h2>
      <p className="mt-auto text-[1.0625rem] font-bold">
        {formatPrice(product.price) ?? 'Precio no disponible'}
      </p>
    </Link>
  )
}
