import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CartProvider from './CartProvider'
import { CART_COUNT_STORAGE_KEY, useCart } from './cart'

function CartConsumer() {
  const { count, addToCount } = useCart()
  return (
    <div>
      <span data-testid="count">{count}</span>
      <button type="button" onClick={() => addToCount(1)}>
        sumar uno
      </button>
    </div>
  )
}

function renderConsumer() {
  return render(
    <CartProvider>
      <CartConsumer />
    </CartProvider>,
  )
}

describe('CartProvider', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('empieza en 0 sin datos persistidos', () => {
    renderConsumer()
    expect(screen.getByTestId('count')).toHaveTextContent('0')
  })

  it('restaura el contador persistido', () => {
    localStorage.setItem(CART_COUNT_STORAGE_KEY, '5')
    renderConsumer()
    expect(screen.getByTestId('count')).toHaveTextContent('5')
  })

  it('ignora valores persistidos corruptos', () => {
    localStorage.setItem(CART_COUNT_STORAGE_KEY, 'no-es-un-numero')
    renderConsumer()
    expect(screen.getByTestId('count')).toHaveTextContent('0')
  })

  it('acumula sobre el contador persistido y guarda el resultado', async () => {
    localStorage.setItem(CART_COUNT_STORAGE_KEY, '5')
    renderConsumer()

    await userEvent.click(screen.getByRole('button', { name: 'sumar uno' }))

    expect(screen.getByTestId('count')).toHaveTextContent('6')
    expect(localStorage.getItem(CART_COUNT_STORAGE_KEY)).toBe('6')
  })

  it('useCart falla fuera del provider', () => {
    expect(() => render(<CartConsumer />)).toThrow(/dentro de <CartProvider>/)
  })
})
