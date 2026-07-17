import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CartProvider from './CartProvider'
import { useCart } from './cart'

function CartConsumer() {
  const { count, updateCount } = useCart()
  return (
    <div>
      <span data-testid="count">{count}</span>
      <button type="button" onClick={() => updateCount(7)}>
        poner 7
      </button>
    </div>
  )
}

describe('CartProvider', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('empieza en 0 sin datos persistidos', () => {
    render(
      <CartProvider>
        <CartConsumer />
      </CartProvider>,
    )
    expect(screen.getByTestId('count')).toHaveTextContent('0')
  })

  it('restaura el contador persistido', () => {
    localStorage.setItem('mobile-shop:cart-count', '5')
    render(
      <CartProvider>
        <CartConsumer />
      </CartProvider>,
    )
    expect(screen.getByTestId('count')).toHaveTextContent('5')
  })

  it('ignora valores persistidos corruptos', () => {
    localStorage.setItem('mobile-shop:cart-count', 'no-es-un-numero')
    render(
      <CartProvider>
        <CartConsumer />
      </CartProvider>,
    )
    expect(screen.getByTestId('count')).toHaveTextContent('0')
  })

  it('actualiza el contador y lo persiste', async () => {
    render(
      <CartProvider>
        <CartConsumer />
      </CartProvider>,
    )

    await userEvent.click(screen.getByRole('button', { name: 'poner 7' }))

    expect(screen.getByTestId('count')).toHaveTextContent('7')
    expect(localStorage.getItem('mobile-shop:cart-count')).toBe('7')
  })

  it('useCart falla fuera del provider', () => {
    expect(() => render(<CartConsumer />)).toThrow(/dentro de <CartProvider>/)
  })
})
