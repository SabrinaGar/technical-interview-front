import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CART_COUNT_STORAGE_KEY } from '../context/cart'
import { renderWithProviders } from '../test/render'
import { productDetailFixture } from '../test/fixtures'
import { addToCart } from '../services/api'
import Header from './Header'
import ProductActions from './ProductActions'
import type { ProductDetail } from '../types'

vi.mock('../services/api')

function renderActions(product: ProductDetail = productDetailFixture) {
  return renderWithProviders(
    <>
      <Header />
      <ProductActions product={product} />
    </>,
  )
}

function headerCounter() {
  return within(screen.getByRole('banner')).getByRole('status')
}

describe('ProductActions', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.mocked(addToCart).mockResolvedValue({ count: 1 })
  })

  it('muestra los selectores con la primera opción seleccionada por defecto', () => {
    renderActions()

    expect(screen.getByLabelText('Almacenamiento')).toHaveValue('2000')
    expect(screen.getByLabelText('Color')).toHaveValue('1000')
  })

  it('muestra el selector aunque solo exista una opción, ya seleccionada', () => {
    renderActions()

    const colorSelect = screen.getByLabelText('Color')
    expect(colorSelect).toHaveValue('1000')
    expect(screen.getByRole('option', { name: 'Black' })).toBeInTheDocument()
  })

  it('añade a la cesta el producto con las opciones seleccionadas', async () => {
    renderActions()

    await userEvent.selectOptions(screen.getByLabelText('Almacenamiento'), '32 GB')
    await userEvent.click(screen.getByRole('button', { name: /añadir a la cesta/i }))

    expect(addToCart).toHaveBeenCalledWith({ id: 'abc123', colorCode: 1000, storageCode: 2001 })
    expect(await screen.findByText(/añadido a la cesta/i)).toBeInTheDocument()
  })

  it('acumula el contador del header con cada añadido y lo persiste', async () => {
    renderActions()
    const button = screen.getByRole('button', { name: /añadir a la cesta/i })

    await userEvent.click(button)
    await screen.findByText(/añadido a la cesta/i)
    expect(headerCounter()).toHaveTextContent('Artículos en la cesta: 1')

    await userEvent.click(button)
    await waitFor(() => expect(headerCounter()).toHaveTextContent('Artículos en la cesta: 2'))
    expect(localStorage.getItem(CART_COUNT_STORAGE_KEY)).toBe('2')
  })

  it('deshabilita el botón cuando el producto no tiene opciones', () => {
    renderActions({
      ...productDetailFixture,
      options: { colors: [], storages: [] },
    })

    expect(screen.getByRole('button', { name: /producto no disponible/i })).toBeDisabled()
  })

  it('muestra un error si el API de la cesta falla', async () => {
    vi.mocked(addToCart).mockRejectedValue(new Error('boom'))
    renderActions()

    await userEvent.click(screen.getByRole('button', { name: /añadir a la cesta/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/no se pudo añadir/i)
    expect(headerCounter()).toHaveTextContent('Artículos en la cesta: 0')
  })
})
