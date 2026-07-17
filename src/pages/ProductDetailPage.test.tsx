import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import CartProvider from '../context/CartProvider'
import ProductDetailPage from './ProductDetailPage'
import { getProductById } from '../services/api'
import { productDetailFixture } from '../test/fixtures'

vi.mock('../services/api')

function renderPage(id = 'abc123') {
  return render(
    <CartProvider>
      <MemoryRouter initialEntries={[`/product/${id}`]}>
        <Routes>
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
      </MemoryRouter>
    </CartProvider>,
  )
}

describe('ProductDetailPage', () => {
  beforeEach(() => {
    vi.mocked(getProductById).mockResolvedValue(productDetailFixture)
  })

  it('pide al API el producto de la URL', async () => {
    renderPage('abc123')
    await screen.findByRole('heading', { name: 'Acer Iconia Talk S' })
    expect(getProductById).toHaveBeenCalledWith('abc123')
  })

  it('muestra la imagen del producto', async () => {
    renderPage()
    const image = await screen.findByRole('img', { name: 'Acer Iconia Talk S' })
    expect(image).toHaveAttribute('src', productDetailFixture.imgUrl)
  })

  it('muestra los atributos de la descripción', async () => {
    renderPage()
    await screen.findByRole('heading', { name: 'Acer Iconia Talk S' })

    expect(screen.getByText('170 €')).toBeInTheDocument()
    expect(screen.getByText('Quad-core 1.3 GHz Cortex-A53')).toBeInTheDocument()
    expect(screen.getByText('2 GB RAM')).toBeInTheDocument()
    expect(screen.getByText('Android 6.0 (Marshmallow)')).toBeInTheDocument()
    expect(screen.getByText('720 x 1280 pixels')).toBeInTheDocument()
    expect(screen.getByText('Non-removable Li-Ion 3400 mAh battery')).toBeInTheDocument()
    expect(screen.getByText('13 MP, autofocus')).toBeInTheDocument()
    expect(screen.getByText('2 MP')).toBeInTheDocument()
    expect(screen.getByText('191.7 x 101 x 9.4 mm')).toBeInTheDocument()
    expect(screen.getByText('260 g')).toBeInTheDocument()
  })

  it('muestra un enlace para volver al listado', async () => {
    renderPage()
    const back = await screen.findByRole('link', { name: /volver al listado/i })
    expect(back).toHaveAttribute('href', '/')
  })

  it('muestra un error si el API falla', async () => {
    vi.mocked(getProductById).mockRejectedValue(new Error('boom'))
    renderPage()
    expect(await screen.findByRole('alert')).toHaveTextContent(/no se pudo cargar/i)
  })
})
