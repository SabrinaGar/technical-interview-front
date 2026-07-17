import { Link, useParams } from 'react-router'

// Stub de la PDP: se implementa completa en el siguiente hito.
export default function ProductDetailPage() {
  const { id } = useParams()

  return (
    <main className="pdp">
      <Link to="/">← Volver al listado</Link>
      <p>Detalle del producto {id} — en construcción.</p>
    </main>
  )
}
