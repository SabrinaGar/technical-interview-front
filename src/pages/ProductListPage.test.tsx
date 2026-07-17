import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import ProductListPage from './ProductListPage'
import { getProducts } from '../services/api'
import type { Product } from '../types'

vi.mock('../services/api')

const products: Product[] = [
  { id: '1', brand: 'Acer', model: 'Iconia Talk S', price: '170', imgUrl: 'img1.jpg' },
  { id: '2', brand: 'Samsung', model: 'Galaxy S8', price: '750', imgUrl: 'img2.jpg' },
]

function renderPage() {
  return render(
    <MemoryRouter>
      <ProductListPage />
    </MemoryRouter>,
  )
}

describe('ProductListPage', () => {
  beforeEach(() => {
    vi.mocked(getProducts).mockResolvedValue(products)
  })

  it('muestra todos los productos que devuelve el API', async () => {
    renderPage()
    expect(await screen.findByText('Iconia Talk S')).toBeInTheDocument()
    expect(screen.getByText('Galaxy S8')).toBeInTheDocument()
    expect(screen.getByText('170 €')).toBeInTheDocument()
  })

  it('cada producto enlaza a su página de detalle', async () => {
    renderPage()
    const item = await screen.findByRole('link', { name: /iconia talk s/i })
    expect(item).toHaveAttribute('href', '/product/1')
  })

  it('filtra en tiempo real por marca', async () => {
    renderPage()
    await screen.findByText('Iconia Talk S')

    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar productos' }), 'samsung')

    expect(screen.getByText('Galaxy S8')).toBeInTheDocument()
    expect(screen.queryByText('Iconia Talk S')).not.toBeInTheDocument()
  })

  it('filtra en tiempo real por modelo', async () => {
    renderPage()
    await screen.findByText('Iconia Talk S')

    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar productos' }), 'galaxy')

    expect(screen.getByText('Galaxy S8')).toBeInTheDocument()
    expect(screen.queryByText('Iconia Talk S')).not.toBeInTheDocument()
  })

  it('avisa cuando ningún producto coincide con la búsqueda', async () => {
    renderPage()
    await screen.findByText('Iconia Talk S')

    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar productos' }), 'nokia')

    expect(screen.getByText(/no hay productos que coincidan/i)).toBeInTheDocument()
  })

  it('muestra un error si el API falla', async () => {
    vi.mocked(getProducts).mockRejectedValue(new Error('boom'))
    renderPage()

    expect(await screen.findByRole('alert')).toHaveTextContent(/no se pudieron cargar/i)
  })
})
