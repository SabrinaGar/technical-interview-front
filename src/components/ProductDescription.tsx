import { Fragment } from 'react'
import type { ProductDetail } from '../types'

function formatSpec(value: string | string[] | undefined): string {
  const text = Array.isArray(value) ? value.filter(Boolean).join(', ') : value
  return text?.trim() ? text : '—'
}

export default function ProductDescription({ product }: { product: ProductDetail }) {
  const specs: Array<[string, string | string[] | undefined]> = [
    ['Marca', product.brand],
    ['Modelo', product.model],
    ['Precio', product.price ? `${product.price} €` : undefined],
    ['CPU', product.cpu],
    ['RAM', product.ram],
    ['Sistema operativo', product.os],
    ['Resolución de pantalla', product.displaySize],
    ['Pantalla', product.displayResolution],
    ['Batería', product.battery],
    ['Cámara principal', product.primaryCamera],
    ['Cámara frontal', product.secondaryCmera],
    ['Dimensiones', product.dimentions],
    ['Peso', product.weight ? `${product.weight} g` : undefined],
  ]

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="text-2xl font-bold">
        {product.brand} {product.model}
      </h1>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        {specs.map(([label, value]) => (
          <Fragment key={label}>
            <dt className="font-medium text-slate-500">{label}</dt>
            <dd className="m-0">{formatSpec(value)}</dd>
          </Fragment>
        ))}
      </dl>
    </section>
  )
}
