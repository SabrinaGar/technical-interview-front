import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import CartProvider from '../context/CartProvider'
import Header from './Header'
import ProductActions from './ProductActions'
import { addToCart } from '../services/api'
import { productDetailFixture } from '../test/fixtures'

vi.mock('../services/api')

function renderActions() {
  return render(
    <CartProvider>
      <MemoryRouter>
        <Header />
        <ProductActions product={productDetailFixture} />
      </MemoryRouter>
    </CartProvider>,
  )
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
    expect(await screen.findByRole('status')).toHaveTextContent(/añadido a la cesta/i)
  })

  it('actualiza el contador del header con la respuesta del API y lo persiste', async () => {
    vi.mocked(addToCart).mockResolvedValue({ count: 3 })
    renderActions()

    await userEvent.click(screen.getByRole('button', { name: /añadir a la cesta/i }))

    await screen.findByRole('status')
    expect(screen.getByLabelText('artículos en la cesta')).toHaveTextContent('3')
    expect(localStorage.getItem('mobile-shop:cart-count')).toBe('3')
  })

  it('muestra un error si el API de la cesta falla', async () => {
    vi.mocked(addToCart).mockRejectedValue(new Error('boom'))
    renderActions()

    await userEvent.click(screen.getByRole('button', { name: /añadir a la cesta/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/no se pudo añadir/i)
    expect(screen.getByLabelText('artículos en la cesta')).toHaveTextContent('0')
  })
})
