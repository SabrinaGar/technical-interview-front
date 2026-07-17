// Acceso seguro a localStorage con fallback en memoria: en entornos sin
// storage (modo privado, quota excedida) los datos viven durante la sesión.
const memoryStore = new Map<string, string>()

export function safeRead(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return memoryStore.get(key) ?? null
  }
}

export function safeWrite(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    memoryStore.set(key, value)
  }
}

export function safeRemove(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch {
    /* la copia en memoria se borra igualmente */
  }
  memoryStore.delete(key)
}
