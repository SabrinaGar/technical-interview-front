import { Link, useLocation } from 'react-router'
import { useCart } from '../context/cart'
import CartIcon from './CartIcon'

export default function Header() {
  const { pathname } = useLocation()
  const { count } = useCart()
  const isDetail = pathname.startsWith('/product/')

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-3">
      <div className="flex items-baseline gap-5">
        <Link
          to="/"
          className="rounded text-xl font-bold text-inherit no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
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
      {/* role="status" (live region) para que los lectores de pantalla
          anuncien los cambios del contador al añadir a la cesta. */}
      <span className="relative inline-flex" role="status">
        <CartIcon />
        <span className="sr-only">Artículos en la cesta: </span>
        <span className="absolute -top-1.5 -right-2 min-w-5 rounded-full bg-blue-600 px-1 text-center text-xs leading-5 font-semibold text-white">
          {count}
        </span>
      </span>
    </header>
  )
}
