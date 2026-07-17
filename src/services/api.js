import { getCached, setCached } from './cache'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'https://itx-frontend-test.onrender.com'

async function fetchJson(path, options) {
  const response = await fetch(`${BASE_URL}${path}`, options)
  if (!response.ok) {
    throw new Error(`Error ${response.status} al llamar a ${path}`)
  }
  return response.json()
}

// GET con caché en cliente: sirve la copia local mientras no haya expirado
// (1 hora) y solo entonces revalida contra el API.
async function cachedGet(path) {
  const cached = getCached(path)
  if (cached !== null) return cached
  const data = await fetchJson(path)
  setCached(path, data)
  return data
}

export function getProducts() {
  return cachedGet('/api/product')
}

export function getProductById(id) {
  return cachedGet(`/api/product/${id}`)
}

export function addToCart({ id, colorCode, storageCode }) {
  return fetchJson('/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, colorCode, storageCode }),
  })
}
