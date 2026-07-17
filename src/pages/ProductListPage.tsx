import { useEffect, useState } from 'react'
import { getProducts } from '../services/api'
import type { Product } from '../types'
import SearchBar from '../components/SearchBar'
import ProductItem from '../components/ProductItem'
import './ProductListPage.css'

type Status = 'loading' | 'ready' | 'error'

export default function ProductListPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<Status>('loading')
  const [query, setQuery] = useState('')

  useEffect(() => {
    let cancelled = false
    getProducts()
      .then((data) => {
        if (cancelled) return
        setProducts(data)
        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  const normalizedQuery = query.trim().toLowerCase()
  const visibleProducts = products.filter((product) =>
    `${product.brand} ${product.model}`.toLowerCase().includes(normalizedQuery),
  )

  return (
    <main className="plp">
      <div className="plp__toolbar">
        <SearchBar value={query} onChange={setQuery} />
      </div>

      {status === 'loading' && <p className="plp__message">Cargando productos…</p>}
      {status === 'error' && (
        <p className="plp__message" role="alert">
          No se pudieron cargar los productos. Inténtalo de nuevo más tarde.
        </p>
      )}
      {status === 'ready' &&
        (visibleProducts.length > 0 ? (
          <ul className="plp__grid">
            {visibleProducts.map((product) => (
              <li key={product.id}>
                <ProductItem product={product} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="plp__message">No hay productos que coincidan con «{query}».</p>
        ))}
    </main>
  )
}
