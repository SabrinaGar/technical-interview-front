import { render, screen } from '@testing-library/react'
import App from './App'
import { getProducts } from './services/api'

vi.mock('./services/api')

describe('App', () => {
  it('renderiza la cabecera y la vista principal con productos', async () => {
    vi.mocked(getProducts).mockResolvedValue([
      { id: '1', brand: 'Acer', model: 'Iconia Talk S', price: '170', imgUrl: 'img1.jpg' },
    ])

    render(<App />)

    expect(screen.getByRole('link', { name: 'Mobile Shop' })).toBeInTheDocument()
    expect(await screen.findByText('Iconia Talk S')).toBeInTheDocument()
  })
})
