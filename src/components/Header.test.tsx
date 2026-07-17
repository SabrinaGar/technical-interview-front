import { screen } from '@testing-library/react'
import { CART_COUNT_STORAGE_KEY } from '../context/cart'
import { renderWithProviders } from '../test/render'
import Header from './Header'

describe('Header', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('muestra el título como enlace a la vista principal', () => {
    renderWithProviders(<Header />)
    const title = screen.getByRole('link', { name: 'Mobile Shop' })
    expect(title).toHaveAttribute('href', '/')
  })

  it('muestra el breadcrumb de inicio en la PLP', () => {
    renderWithProviders(<Header />)
    expect(screen.getByRole('link', { name: 'Inicio' })).toBeInTheDocument()
    expect(screen.queryByText('Detalle del producto')).not.toBeInTheDocument()
  })

  it('añade el breadcrumb de detalle en la PDP', () => {
    renderWithProviders(<Header />, { route: '/product/abc123' })
    expect(screen.getByText('Detalle del producto')).toBeInTheDocument()
  })

  it('anuncia el contador de artículos de la cesta', () => {
    renderWithProviders(<Header />)
    expect(screen.getByRole('status')).toHaveTextContent('Artículos en la cesta: 0')
  })

  it('muestra el contador persistido de la cesta', () => {
    localStorage.setItem(CART_COUNT_STORAGE_KEY, '3')
    renderWithProviders(<Header />)
    expect(screen.getByRole('status')).toHaveTextContent('Artículos en la cesta: 3')
  })
})
