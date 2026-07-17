import { Link } from 'react-router'
import type { Product } from '../types'

export default function ProductItem({ product }: { product: Product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="flex flex-1 flex-col rounded-xl border border-slate-200 bg-white p-4 text-inherit no-underline transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <img
        className="mb-3 aspect-3/4 w-full object-contain"
        src={product.imgUrl}
        alt={`${product.brand} ${product.model}`}
        loading="lazy"
      />
      <p className="text-[0.8125rem] tracking-wide text-slate-500 uppercase">{product.brand}</p>
      <h2 className="mt-0.5 mb-2 text-base font-semibold">{product.model}</h2>
      <p className="mt-auto text-[1.0625rem] font-bold">
        {product.price ? `${product.price} €` : 'Precio no disponible'}
      </p>
    </Link>
  )
}
