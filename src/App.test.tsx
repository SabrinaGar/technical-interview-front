import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renderiza el título de la aplicación', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /mobile shop/i })).toBeInTheDocument()
  })
})
