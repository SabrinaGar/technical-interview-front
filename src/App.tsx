import { useEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import CartProvider from './context/CartProvider'
import Header from './components/Header'
import ProductListPage from './pages/ProductListPage'
import ProductDetailPage from './pages/ProductDetailPage'

// En una SPA el foco no se mueve solo al navegar: tras cada cambio de ruta lo
// llevamos al <main> y subimos el scroll, para que teclado y lectores de
// pantalla perciban la nueva vista.
function RouteFocus() {
  const { pathname } = useLocation()
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    const main = document.querySelector('main')
    if (main) {
      main.tabIndex = -1
      main.focus({ preventScroll: true })
    }
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <RouteFocus />
        <Header />
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
