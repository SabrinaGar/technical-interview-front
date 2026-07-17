import { Link, useLocation } from 'react-router'
import { useCart } from '../context/cart'

export default function Header() {
  const { pathname } = useLocation()
  const { count } = useCart()
  const isDetail = pathname.startsWith('/product/')

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-3">
      <div className="flex items-baseline gap-5">
        <Link to="/" className="text-xl font-bold text-inherit no-underline">
          Mobile Shop
        </Link>
        <nav aria-label="migas de pan">
          <ol className="flex gap-2 text-sm text-slate-500">
            <li>
              <Link to="/" className="text-inherit">
                Inicio
              </Link>
            </li>
            {isDetail && (
              <li aria-current="page" className="before:mr-2 before:content-['/']">
                Detalle del producto
              </li>
            )}
          </ol>
        </nav>
      </div>
      <span className="text-base" aria-label="artículos en la cesta">
        🛒 <span className="font-semibold">{count}</span>
      </span>
    </header>
  )
}
