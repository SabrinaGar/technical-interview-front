import { useEffect, useState } from 'react'

export type FetchState<T> =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: T }

// Estado de una petición asíncrona como unión discriminada: 'ready' garantiza
// datos por tipo (imposible un 'ready' sin datos).
export function useFetch<T>(fetcher: () => Promise<T>, key: string): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({ status: 'loading' })
  const [lastKey, setLastKey] = useState(key)

  // Si cambia la clave (p. ej. el :id de la ruta), volvemos a 'loading' en el
  // propio render — patrón de estado derivado de React — para no mostrar
  // datos del elemento anterior mientras carga el nuevo.
  if (key !== lastKey) {
    setLastKey(key)
    setState({ status: 'loading' })
  }

  useEffect(() => {
    let cancelled = false
    fetcher()
      .then((data) => {
        if (!cancelled) setState({ status: 'ready', data })
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error' })
      })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` identifica la petición; `fetcher` es una arrow nueva en cada render
  }, [key])

  return state
}
