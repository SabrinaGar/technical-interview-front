import { Fragment } from 'react'
import type { ProductDetail } from '../types'
import { formatPrice, formatSpec } from '../utils/format'
import Card from './Card'

export default function ProductDescription({ product }: { product: ProductDetail }) {
  const specs: Array<[string, string | string[] | undefined]> = [
    ['Marca', product.brand],
    ['Modelo', product.model],
    ['Precio', formatPrice(product.price)],
    ['CPU', product.cpu],
    ['RAM', product.ram],
    ['Sistema operativo', product.os],
    // El API trae displayResolution/displaySize intercambiados (ver types.ts):
    // los píxeles están en displaySize y las pulgadas en displayResolution.
    ['Resolución de pantalla', product.displaySize],
    ['Pantalla', product.displayResolution],
    ['Batería', product.battery],
    ['Cámara principal', product.primaryCamera],
    ['Cámara frontal', product.secondaryCmera],
    ['Dimensiones', product.dimentions],
    ['Peso', product.weight ? `${product.weight} g` : undefined],
  ]

  return (
    <Card as="section" className="p-6">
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
    </Card>
  )
}
