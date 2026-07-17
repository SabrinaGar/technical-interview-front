import { Link, useParams } from 'react-router'

// Stub de la PDP: se implementa completa en el siguiente hito.
export default function ProductDetailPage() {
  const { id } = useParams()

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Link to="/" className="text-blue-600">
        ← Volver al listado
      </Link>
      <p className="mt-4">Detalle del producto {id} — en construcción.</p>
    </main>
  )
}
