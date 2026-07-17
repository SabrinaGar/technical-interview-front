import { getProducts, getProductById, addToCart } from './api'

const BASE_URL = 'https://itx-frontend-test.onrender.com'

const fetchMock = vi.fn()

function okResponse(data: unknown): Response {
  return { ok: true, status: 200, json: () => Promise.resolve(data) } as Response
}

describe('api', () => {
  beforeEach(() => {
    localStorage.clear()
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('getProducts pide el listado al API', async () => {
    const products = [{ id: '1', brand: 'Acer', model: 'Iconia' }]
    fetchMock.mockResolvedValue(okResponse(products))

    await expect(getProducts()).resolves.toEqual(products)
    expect(fetchMock).toHaveBeenCalledWith(`${BASE_URL}/api/product`, undefined)
  })

  it('getProducts sirve la segunda llamada desde caché sin tocar el API', async () => {
    fetchMock.mockResolvedValue(okResponse([{ id: '1' }]))

    await getProducts()
    await expect(getProducts()).resolves.toEqual([{ id: '1' }])
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('no duplica peticiones concurrentes al mismo path', async () => {
    fetchMock.mockResolvedValue(okResponse([{ id: '1' }]))

    const [first, second] = await Promise.all([getProducts(), getProducts()])

    expect(first).toEqual([{ id: '1' }])
    expect(second).toEqual([{ id: '1' }])
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('getProductById pide el detalle y lo cachea por id', async () => {
    fetchMock.mockResolvedValue(okResponse({ id: 'abc', brand: 'Acer' }))

    await getProductById('abc')
    await getProductById('abc')
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(`${BASE_URL}/api/product/abc`, undefined)
  })

  it('addToCart hace POST con el producto y devuelve el contador', async () => {
    fetchMock.mockResolvedValue(okResponse({ count: 3 }))

    const result = await addToCart({ id: 'abc', colorCode: 1, storageCode: 2 })

    expect(result).toEqual({ count: 3 })
    expect(fetchMock).toHaveBeenCalledWith(`${BASE_URL}/api/cart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 'abc', colorCode: 1, storageCode: 2 }),
    })
  })

  it('addToCart no se cachea: cada llamada llega al API', async () => {
    fetchMock.mockResolvedValue(okResponse({ count: 1 }))

    await addToCart({ id: 'abc', colorCode: 1, storageCode: 2 })
    await addToCart({ id: 'abc', colorCode: 1, storageCode: 2 })
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('lanza un error si el API responde con fallo', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500 } as Response)

    await expect(getProducts()).rejects.toThrow('Error 500')
  })
})
