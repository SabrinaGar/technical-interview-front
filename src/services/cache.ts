const PREFIX = 'mobile-shop:'
const DEFAULT_TTL_MS = 60 * 60 * 1000 // 1 hora, requisito de la prueba

// Fallback en memoria para entornos sin localStorage (p. ej. modo privado
// con cuota 0): la caché sigue funcionando durante la sesión.
const memoryStore = new Map<string, string>()

interface CacheEntry {
  value: unknown
  expiresAt: number
}

function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return memoryStore.get(key) ?? null
  }
}

function write(key: string, raw: string): void {
  try {
    localStorage.setItem(key, raw)
  } catch {
    memoryStore.set(key, raw)
  }
}

function remove(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch {
    /* la entrada en memoria se borra igualmente */
  }
  memoryStore.delete(key)
}

export function getCached<T>(key: string): T | null {
  const raw = read(PREFIX + key)
  if (raw === null) return null
  try {
    const { value, expiresAt } = JSON.parse(raw) as CacheEntry
    if (Date.now() >= expiresAt) {
      remove(PREFIX + key)
      return null
    }
    return value as T
  } catch {
    remove(PREFIX + key)
    return null
  }
}

export function setCached(key: string, value: unknown, ttlMs: number = DEFAULT_TTL_MS): void {
  const raw = JSON.stringify({ value, expiresAt: Date.now() + ttlMs } satisfies CacheEntry)
  write(PREFIX + key, raw)
}
