import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProductActions from './ProductActions'
import { addToCart } from '../services/api'
import { productDetailFixture } from '../test/fixtures'

vi.mock('../services/api')

describe('ProductActions', () => {
  beforeEach(() => {
    vi.mocked(addToCart).mockResolvedValue({ count: 1 })
  })

  it('muestra los selectores con la primera opción seleccionada por defecto', () => {
    render(<ProductActions product={productDetailFixture} />)

    expect(screen.getByLabelText('Almacenamiento')).toHaveValue('2000')
    expect(screen.getByLabelText('Color')).toHaveValue('1000')
  })

  it('muestra el selector aunque solo exista una opción, ya seleccionada', () => {
    render(<ProductActions product={productDetailFixture} />)

    const colorSelect = screen.getByLabelText('Color')
    expect(colorSelect).toHaveValue('1000')
    expect(screen.getByRole('option', { name: 'Black' })).toBeInTheDocument()
  })

  it('añade a la cesta el producto con las opciones seleccionadas', async () => {
    render(<ProductActions product={productDetailFixture} />)

    await userEvent.selectOptions(screen.getByLabelText('Almacenamiento'), '32 GB')
    await userEvent.click(screen.getByRole('button', { name: /añadir a la cesta/i }))

    expect(addToCart).toHaveBeenCalledWith({ id: 'abc123', colorCode: 1000, storageCode: 2001 })
    expect(await screen.findByRole('status')).toHaveTextContent(/añadido a la cesta/i)
  })

  it('muestra un error si el API de la cesta falla', async () => {
    vi.mocked(addToCart).mockRejectedValue(new Error('boom'))
    render(<ProductActions product={productDetailFixture} />)

    await userEvent.click(screen.getByRole('button', { name: /añadir a la cesta/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/no se pudo añadir/i)
  })
})
