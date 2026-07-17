import { render, screen } from '@testing-library/react'
import App from './App'
import { getProducts } from './services/api'
import { productListFixture } from './test/fixtures'

vi.mock('./services/api')

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renderiza la cabecera y la vista principal con productos', async () => {
    vi.mocked(getProducts).mockResolvedValue(productListFixture)

    render(<App />)

    expect(screen.getByRole('link', { name: 'Mobile Shop' })).toBeInTheDocument()
    expect(await screen.findByText('Iconia Talk S')).toBeInTheDocument()
  })
})
