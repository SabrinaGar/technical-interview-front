import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getProductById } from '../services/api'
import type { ProductDetail } from '../types'
import ProductImage from '../components/ProductImage'
import ProductDescription from '../components/ProductDescription'
import ProductActions from '../components/ProductActions'

type Status = 'loading' | 'ready' | 'error'

export default function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState<ProductDetail | null>(null)
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    if (!id) return
    let cancelled = false
    getProductById(id)
      .then((data) => {
        if (cancelled) return
        setProduct(data)
        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [id])

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Link to="/" className="text-blue-600 hover:underline">
        ← Volver al listado
      </Link>

      {status === 'loading' && <p className="mt-4 text-slate-500">Cargando producto…</p>}
      {status === 'error' && (
        <p className="mt-4 text-slate-500" role="alert">
          No se pudo cargar el producto. Inténtalo de nuevo más tarde.
        </p>
      )}
      {status === 'ready' && product && (
        <div className="mt-6 grid items-start gap-8 md:grid-cols-2">
          <ProductImage product={product} />
          <div className="flex flex-col gap-6">
            <ProductDescription product={product} />
            <ProductActions product={product} />
          </div>
        </div>
      )}
    </main>
  )
}
