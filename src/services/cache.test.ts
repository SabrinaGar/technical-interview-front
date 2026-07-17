import { getCached, setCached } from './cache'

const ONE_HOUR_MS = 60 * 60 * 1000

describe('cache', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('guarda y recupera un valor', () => {
    setCached('clave', { hola: 'mundo' })
    expect(getCached('clave')).toEqual({ hola: 'mundo' })
  })

  it('devuelve null si la clave no existe', () => {
    expect(getCached('inexistente')).toBeNull()
  })

  it('sirve el valor mientras no haya pasado 1 hora', () => {
    setCached('clave', 'valor')
    vi.advanceTimersByTime(ONE_HOUR_MS - 1)
    expect(getCached('clave')).toBe('valor')
  })

  it('expira el valor pasada 1 hora', () => {
    setCached('clave', 'valor')
    vi.advanceTimersByTime(ONE_HOUR_MS)
    expect(getCached('clave')).toBeNull()
  })

  it('acepta un ttl personalizado', () => {
    setCached('clave', 'valor', 1000)
    vi.advanceTimersByTime(1000)
    expect(getCached('clave')).toBeNull()
  })

  it('descarta entradas corruptas', () => {
    localStorage.setItem('mobile-shop:clave', 'esto no es json')
    expect(getCached('clave')).toBeNull()
    expect(localStorage.getItem('mobile-shop:clave')).toBeNull()
  })

  it('descarta entradas con JSON válido pero sin la forma esperada', () => {
    localStorage.setItem('mobile-shop:clave', '{}')
    expect(getCached('clave')).toBeNull()
    expect(localStorage.getItem('mobile-shop:clave')).toBeNull()
  })
})
