import { getCached, setCached } from './cache'
import type { CartItem, CartResponse, Product, ProductDetail } from '../types'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'https://itx-frontend-test.onrender.com'

async function fetchJson<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, options)
  if (!response.ok) {
    throw new Error(`Error ${response.status} al llamar a ${path}`)
  }
  return response.json() as Promise<T>
}

// GET con caché en cliente: sirve la copia local mientras no haya expirado
// (1 hora) y solo entonces revalida contra el API.
async function cachedGet<T>(path: string): Promise<T> {
  const cached = getCached<T>(path)
  if (cached !== null) return cached
  const data = await fetchJson<T>(path)
  setCached(path, data)
  return data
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
