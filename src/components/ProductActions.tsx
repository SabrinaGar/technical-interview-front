import { useState } from 'react'
import { addToCart } from '../services/api'
import { useCart } from '../context/cart'
import type { ProductDetail, ProductOption } from '../types'
import Card from './Card'

type Status = 'idle' | 'adding' | 'added' | 'error'

interface OptionSelectProps {
  label: string
  options: ProductOption[]
  value: number
  onChange: (code: number) => void
}

function OptionSelect({ label, options, value, onChange }: OptionSelectProps) {
  return (
    <label className="flex flex-1 flex-col gap-1 text-sm font-medium text-slate-600">
      {label}
      <select
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {options.map((option) => (
          <option key={option.code} value={option.code}>
            {option.name}
          </option>
        ))}
      </select>
    </label>
  )
}

export default function ProductActions({ product }: { product: ProductDetail }) {
  const { colors, storages } = product.options
  // Selección por defecto: la primera opción disponible (requisito cuando
  // solo existe una, y un valor inicial razonable en el resto de casos).
  const [colorCode, setColorCode] = useState(colors[0]?.code ?? -1)
  const [storageCode, setStorageCode] = useState(storages[0]?.code ?? -1)
  const [status, setStatus] = useState<Status>('idle')
  const { addToCount } = useCart()

  const unavailable = colors.length === 0 || storages.length === 0

  async function handleAdd() {
    setStatus('adding')
    try {
      const { count } = await addToCart({ id: product.id, colorCode, storageCode })
      addToCount(count)
      setStatus('added')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Card as="section" className="p-6">
      <h2 className="text-lg font-semibold">Opciones</h2>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row">
        <OptionSelect
          label="Almacenamiento"
          options={storages}
          value={storageCode}
          onChange={setStorageCode}
        />
        <OptionSelect label="Color" options={colors} value={colorCode} onChange={setColorCode} />
      </div>
      <button
        type="button"
        className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-60"
        onClick={handleAdd}
        disabled={status === 'adding' || unavailable}
      >
        {unavailable
          ? 'Producto no disponible'
          : status === 'adding'
            ? 'Añadiendo…'
            : 'Añadir a la cesta'}
      </button>
      {status === 'added' && (
        <p className="mt-3 text-sm text-green-700" role="status">
          Producto añadido a la cesta.
        </p>
      )}
      {status === 'error' && (
        <p className="mt-3 text-sm text-red-600" role="alert">
          No se pudo añadir el producto. Inténtalo de nuevo.
        </p>
      )}
    </Card>
  )
}
