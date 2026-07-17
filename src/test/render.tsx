import { render } from '@testing-library/react'
import type { ReactNode } from 'react'
import { MemoryRouter } from 'react-router'
import CartProvider from '../context/CartProvider'

// Render con el mismo árbol de providers que App (contexto de cesta + router),
// para que todas las suites lo compartan y crezca en un único sitio.
export function renderWithProviders(ui: ReactNode, { route = '/' }: { route?: string } = {}) {
  return render(
    <CartProvider>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </CartProvider>,
  )
}
