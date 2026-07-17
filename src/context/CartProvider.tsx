import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { safeRead, safeWrite } from '../services/storage'
import { CART_COUNT_STORAGE_KEY, CartContext } from './cart'

function readStoredCount(): number {
  const parsed = Number(safeRead(CART_COUNT_STORAGE_KEY))
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 0
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(readStoredCount)

  // La prueba pide mostrar el nº de ítems añadidos en el header de cualquier
  // vista y persistirlo. El API de la prueba responde siempre { count: 1 } por
  // POST, así que tratamos la respuesta como incremento, no como total.
  const addToCount = useCallback((delta: number) => {
    setCount((current) => current + delta)
  }, [])

  useEffect(() => {
    safeWrite(CART_COUNT_STORAGE_KEY, String(count))
  }, [count])

  const value = useMemo(() => ({ count, addToCount }), [count, addToCount])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
