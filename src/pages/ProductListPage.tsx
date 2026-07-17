import { useEffect, useState } from 'react'
import { getProducts } from '../services/api'
import type { Product } from '../types'
import SearchBar from '../components/SearchBar'
import ProductItem from '../components/ProductItem'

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
    <main className="mx-auto max-w-6xl p-6">
      <div className="mb-6 flex justify-end">
        <SearchBar value={query} onChange={setQuery} />
      </div>

      {status === 'loading' && <p className="text-slate-500">Cargando productos…</p>}
      {status === 'error' && (
        <p className="text-slate-500" role="alert">
          No se pudieron cargar los productos. Inténtalo de nuevo más tarde.
        </p>
      )}
      {status === 'ready' &&
        (visibleProducts.length > 0 ? (
          <ul className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <li key={product.id} className="flex">
                <ProductItem product={product} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-500">No hay productos que coincidan con «{query}».</p>
        ))}
    </main>
  )
}
