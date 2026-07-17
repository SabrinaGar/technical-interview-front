import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import Header from './Header'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Header />
    </MemoryRouter>,
  )
}

describe('Header', () => {
  it('muestra el título como enlace a la vista principal', () => {
    renderAt('/')
    const title = screen.getByRole('link', { name: 'Mobile Shop' })
    expect(title).toHaveAttribute('href', '/')
  })

  it('muestra el breadcrumb de inicio en la PLP', () => {
    renderAt('/')
    expect(screen.getByRole('link', { name: 'Inicio' })).toBeInTheDocument()
    expect(screen.queryByText('Detalle del producto')).not.toBeInTheDocument()
  })

  it('añade el breadcrumb de detalle en la PDP', () => {
    renderAt('/product/abc123')
    expect(screen.getByText('Detalle del producto')).toBeInTheDocument()
  })

  it('muestra el contador de artículos de la cesta', () => {
    renderAt('/')
    expect(screen.getByLabelText('artículos en la cesta')).toHaveTextContent('0')
  })
})
