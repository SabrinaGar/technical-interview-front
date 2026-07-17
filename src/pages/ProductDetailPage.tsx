import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { getProductById } from '../services/api'
import { useFetch } from '../hooks/useFetch'
import ProductImage from '../components/ProductImage'
import ProductDescription from '../components/ProductDescription'
import ProductActions from '../components/ProductActions'

function SkeletonDetail() {
  return (
    <div className="mt-6 grid animate-pulse items-start gap-8 md:grid-cols-2" aria-hidden="true">
      <div className="h-96 rounded-xl border border-slate-200 bg-white p-8">
        <div className="h-full w-full rounded-lg bg-slate-100" />
      </div>
      <div className="flex flex-col gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="h-7 w-2/3 rounded bg-slate-100" />
          <div className="mt-4 space-y-2">
            {Array.from({ length: 8 }, (_, index) => (
              <div key={index} className="h-4 rounded bg-slate-100" />
            ))}
          </div>
        </div>
        <div className="h-40 rounded-xl border border-slate-200 bg-white p-6">
          <div className="h-full w-full rounded-lg bg-slate-100" />
        </div>
      </div>
    </div>
  )
}

export default function ProductDetailPage() {
  const { id = '' } = useParams()
  const product = useFetch(() => getProductById(id), id)

  useEffect(() => {
    if (product.status === 'ready') {
      document.title = `${product.data.brand} ${product.data.model} — Mobile Shop`
    }
  }, [product])

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Link
        to="/"
        className="rounded text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        ← Volver al listado
      </Link>

      {product.status === 'loading' && (
        <>
          <p className="sr-only" role="status">
            Cargando producto…
          </p>
          <SkeletonDetail />
        </>
      )}
      {product.status === 'error' && (
        <p className="mt-4 text-slate-500" role="alert">
          No se pudo cargar el producto. Inténtalo de nuevo más tarde.
        </p>
      )}
      {product.status === 'ready' && (
        <div className="mt-6 grid items-start gap-8 md:grid-cols-2">
          <ProductImage product={product.data} />
          <div className="flex flex-col gap-6">
            <ProductDescription product={product.data} />
            <ProductActions key={product.data.id} product={product.data} />
          </div>
        </div>
      )}
    </main>
  )
}
