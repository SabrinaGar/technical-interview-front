const PREFIX = 'mobile-shop:'
const DEFAULT_TTL_MS = 60 * 60 * 1000 // 1 hora, requisito de la prueba

// Fallback en memoria para entornos sin localStorage (p. ej. modo privado
// con cuota 0): la caché sigue funcionando durante la sesión.
const memoryStore = new Map()

function read(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return memoryStore.get(key) ?? null
  }
}

function write(key, raw) {
  try {
    localStorage.setItem(key, raw)
  } catch {
    memoryStore.set(key, raw)
  }
}

function remove(key) {
  try {
    localStorage.removeItem(key)
  } catch {
    /* la entrada en memoria se borra igualmente */
  }
  memoryStore.delete(key)
}

export function getCached(key) {
  const raw = read(PREFIX + key)
  if (raw === null) return null
  try {
    const { value, expiresAt } = JSON.parse(raw)
    if (Date.now() >= expiresAt) {
      remove(PREFIX + key)
      return null
    }
    return value
  } catch {
    remove(PREFIX + key)
    return null
  }
}

export function setCached(key, value, ttlMs = DEFAULT_TTL_MS) {
  const raw = JSON.stringify({ value, expiresAt: Date.now() + ttlMs })
  write(PREFIX + key, raw)
}
