import { useEffect, useState } from 'react'
import { getProducts } from '../services/api'
import { useFetch } from '../hooks/useFetch'
import SearchBar from '../components/SearchBar'
import ProductItem from '../components/ProductItem'

const GRID_CLASSES = 'grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'

function SkeletonGrid() {
  return (
    <ul className={GRID_CLASSES} aria-hidden="true">
      {Array.from({ length: 8 }, (_, index) => (
        <li key={index} className="animate-pulse rounded-xl border border-slate-200 bg-white p-4">
          <div className="mb-3 aspect-3/4 w-full rounded-lg bg-slate-100" />
          <div className="h-3 w-1/3 rounded bg-slate-100" />
          <div className="mt-2 h-4 w-2/3 rounded bg-slate-100" />
          <div className="mt-3 h-5 w-1/4 rounded bg-slate-100" />
        </li>
      ))}
    </ul>
  )
}

export default function ProductListPage() {
  const products = useFetch(getProducts, 'products')
  const [query, setQuery] = useState('')

  useEffect(() => {
    document.title = 'Mobile Shop — Compra de dispositivos móviles'
  }, [])

  const normalizedQuery = query.trim().toLowerCase()
  const visibleProducts =
    products.status === 'ready'
      ? products.data.filter((product) =>
          `${product.brand} ${product.model}`.toLowerCase().includes(normalizedQuery),
        )
      : []

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="sr-only">Compra de dispositivos móviles</h1>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-slate-500" role="status">
          {products.status === 'loading' && <span className="sr-only">Cargando productos…</span>}
          {products.status === 'ready' &&
            `${visibleProducts.length} ${visibleProducts.length === 1 ? 'producto' : 'productos'}`}
        </p>
        <SearchBar value={query} onChange={setQuery} />
      </div>

      {products.status === 'loading' && <SkeletonGrid />}
      {products.status === 'error' && (
        <p className="text-slate-500" role="alert">
          No se pudieron cargar los productos. Inténtalo de nuevo más tarde.
        </p>
      )}
      {products.status === 'ready' && visibleProducts.length === 0 && (
        <p className="text-slate-500">No hay productos que coincidan con «{query}».</p>
      )}
      {products.status === 'ready' && visibleProducts.length > 0 && (
        <ul className={GRID_CLASSES}>
          {visibleProducts.map((product) => (
            <li key={product.id} className="flex">
              <ProductItem product={product} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
