import { getCached, setCached } from './cache'
import type { CartItem, CartResponse, Product, ProductDetail } from '../types'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'https://itx-frontend-test.onrender.com'

async function fetchJson<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, options)
  if (!response.ok) {
    throw new Error(`Error ${response.status} al llamar a ${path}`)
  }
  return response.json()
}

// Peticiones GET en curso, para no duplicar fetches del mismo path
// (p. ej. los efectos dobles de StrictMode en desarrollo).
const inFlight = new Map<string, Promise<unknown>>()

// GET con caché en cliente: sirve la copia local mientras no haya expirado
// (1 hora) y solo entonces revalida contra el API.
function cachedGet<T>(path: string): Promise<T> {
  const cached = getCached<T>(path)
  if (cached !== null) return Promise.resolve(cached)

  const pending = inFlight.get(path)
  if (pending) return pending as Promise<T>

  const request = fetchJson<T>(path)
    .then((data) => {
      setCached(path, data)
      return data
    })
    .finally(() => {
      inFlight.delete(path)
    })
  inFlight.set(path, request)
  return request
}

export function getProducts(): Promise<Product[]> {
  return cachedGet<Product[]>('/api/product')
}

export function getProductById(id: string): Promise<ProductDetail> {
  return cachedGet<ProductDetail>(`/api/product/${id}`)
}

export function addToCart({ id, colorCode, storageCode }: CartItem): Promise<CartResponse> {
  return fetchJson<CartResponse>('/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, colorCode, storageCode }),
  })
}
