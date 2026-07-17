import { createContext, useContext } from 'react'

export const CART_COUNT_STORAGE_KEY = 'mobile-shop:cart-count'

export interface CartState {
  count: number
  addToCount: (delta: number) => void
}

export const CartContext = createContext<CartState | null>(null)

export function useCart(): CartState {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return context
}
