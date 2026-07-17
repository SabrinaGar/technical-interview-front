import { Link, useLocation } from 'react-router'
import './Header.css'

export default function Header() {
  const { pathname } = useLocation()
  const isDetail = pathname.startsWith('/product/')

  return (
    <header className="header">
      <div className="header__left">
        <Link to="/" className="header__title">
          Mobile Shop
        </Link>
        <nav aria-label="migas de pan">
          <ol className="header__breadcrumbs">
            <li>
              <Link to="/">Inicio</Link>
            </li>
            {isDetail && <li aria-current="page">Detalle del producto</li>}
          </ol>
        </nav>
      </div>
      <span className="header__cart" aria-label="artículos en la cesta">
        🛒 <span className="header__cart-count">0</span>
      </span>
    </header>
  )
}
