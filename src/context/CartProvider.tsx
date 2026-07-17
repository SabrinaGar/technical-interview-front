import { useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { CartContext } from './cart'

// El número de ítems lo devuelve el API al añadir y la prueba pide
// persistirlo para mostrarlo en la cabecera en cualquier vista.
const STORAGE_KEY = 'mobile-shop:cart-count'

function readStoredCount(): number {
  try {
    const parsed = Number(localStorage.getItem(STORAGE_KEY))
    return Number.isInteger(parsed) && parsed > 0 ? parsed : 0
  } catch {
    return 0
  }
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(readStoredCount)

  const updateCount = useCallback((next: number) => {
    setCount(next)
    try {
      localStorage.setItem(STORAGE_KEY, String(next))
    } catch {
      /* sin storage disponible, el contador vive solo en memoria */
    }
  }, [])

  const value = useMemo(() => ({ count, updateCount }), [count, updateCount])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
