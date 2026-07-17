import { createContext, useContext } from 'react'

export interface CartState {
  count: number
  updateCount: (count: number) => void
}

export const CartContext = createContext<CartState | null>(null)

export function useCart(): CartState {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return context
}
