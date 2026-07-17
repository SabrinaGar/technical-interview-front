import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../test/render'
import { productListFixture } from '../test/fixtures'
import { getProducts } from '../services/api'
import ProductListPage from './ProductListPage'

vi.mock('../services/api')

describe('ProductListPage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.mocked(getProducts).mockResolvedValue(productListFixture)
  })

  it('muestra todos los productos que devuelve el API', async () => {
    renderWithProviders(<ProductListPage />)
    expect(await screen.findByText('Iconia Talk S')).toBeInTheDocument()
    expect(screen.getByText('Galaxy S8')).toBeInTheDocument()
    expect(screen.getByText('170 €')).toBeInTheDocument()
    expect(screen.getByText('2 productos')).toBeInTheDocument()
  })

  it('cada producto enlaza a su página de detalle', async () => {
    renderWithProviders(<ProductListPage />)
    const item = await screen.findByRole('link', { name: /iconia talk s/i })
    expect(item).toHaveAttribute('href', '/product/1')
  })

  it('filtra en tiempo real por marca', async () => {
    renderWithProviders(<ProductListPage />)
    await screen.findByText('Iconia Talk S')

    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar productos' }), 'samsung')

    expect(screen.getByText('Galaxy S8')).toBeInTheDocument()
    expect(screen.queryByText('Iconia Talk S')).not.toBeInTheDocument()
    expect(screen.getByText('1 producto')).toBeInTheDocument()
  })

  it('filtra en tiempo real por modelo', async () => {
    renderWithProviders(<ProductListPage />)
    await screen.findByText('Iconia Talk S')

    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar productos' }), 'galaxy')

    expect(screen.getByText('Galaxy S8')).toBeInTheDocument()
    expect(screen.queryByText('Iconia Talk S')).not.toBeInTheDocument()
  })

  it('avisa cuando ningún producto coincide con la búsqueda', async () => {
    renderWithProviders(<ProductListPage />)
    await screen.findByText('Iconia Talk S')

    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar productos' }), 'nokia')

    expect(screen.getByText(/no hay productos que coincidan/i)).toBeInTheDocument()
  })

  it('tiene un encabezado principal accesible', async () => {
    renderWithProviders(<ProductListPage />)
    expect(
      screen.getByRole('heading', { level: 1, name: /compra de dispositivos móviles/i }),
    ).toBeInTheDocument()
  })

  it('muestra un error si el API falla', async () => {
    vi.mocked(getProducts).mockRejectedValue(new Error('boom'))
    renderWithProviders(<ProductListPage />)

    expect(await screen.findByRole('alert')).toHaveTextContent(/no se pudieron cargar/i)
  })
})
