import { getProducts, getProductById, addToCart } from './api'

const BASE_URL = 'https://itx-frontend-test.onrender.com'

function okResponse(data) {
  return { ok: true, status: 200, json: () => Promise.resolve(data) }
}

describe('api', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('getProducts pide el listado al API', async () => {
    const products = [{ id: '1', brand: 'Acer', model: 'Iconia' }]
    fetch.mockResolvedValue(okResponse(products))

    await expect(getProducts()).resolves.toEqual(products)
    expect(fetch).toHaveBeenCalledWith(`${BASE_URL}/api/product`, undefined)
  })

  it('getProducts sirve la segunda llamada desde caché sin tocar el API', async () => {
    fetch.mockResolvedValue(okResponse([{ id: '1' }]))

    await getProducts()
    await expect(getProducts()).resolves.toEqual([{ id: '1' }])
    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it('getProductById pide el detalle y lo cachea por id', async () => {
    fetch.mockResolvedValue(okResponse({ id: 'abc', brand: 'Acer' }))

    await getProductById('abc')
    await getProductById('abc')
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(fetch).toHaveBeenCalledWith(`${BASE_URL}/api/product/abc`, undefined)
  })

  it('addToCart hace POST con el producto y devuelve el contador', async () => {
    fetch.mockResolvedValue(okResponse({ count: 3 }))

    const result = await addToCart({ id: 'abc', colorCode: 1, storageCode: 2 })

    expect(result).toEqual({ count: 3 })
    expect(fetch).toHaveBeenCalledWith(`${BASE_URL}/api/cart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 'abc', colorCode: 1, storageCode: 2 }),
    })
  })

  it('addToCart no se cachea: cada llamada llega al API', async () => {
    fetch.mockResolvedValue(okResponse({ count: 1 }))

    await addToCart({ id: 'abc', colorCode: 1, storageCode: 2 })
    await addToCart({ id: 'abc', colorCode: 1, storageCode: 2 })
    expect(fetch).toHaveBeenCalledTimes(2)
  })

  it('lanza un error si el API responde con fallo', async () => {
    fetch.mockResolvedValue({ ok: false, status: 500, json: () => Promise.resolve({}) })

    await expect(getProducts()).rejects.toThrow('Error 500')
  })
})
