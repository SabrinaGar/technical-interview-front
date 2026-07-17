import { safeRead, safeRemove, safeWrite } from './storage'

const PREFIX = 'mobile-shop:'
const DEFAULT_TTL_MS = 60 * 60 * 1000 // 1 hora, requisito de la prueba

interface CacheEntry {
  value: unknown
  expiresAt: number
}

function isCacheEntry(parsed: unknown): parsed is CacheEntry {
  return (
    typeof parsed === 'object' &&
    parsed !== null &&
    'value' in parsed &&
    typeof (parsed as CacheEntry).expiresAt === 'number'
  )
}

export function getCached<T>(key: string): T | null {
  const raw = safeRead(PREFIX + key)
  if (raw === null) return null
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!isCacheEntry(parsed) || Date.now() >= parsed.expiresAt) {
      safeRemove(PREFIX + key)
      return null
    }
    return parsed.value as T
  } catch {
    safeRemove(PREFIX + key)
    return null
  }
}

export function setCached(key: string, value: unknown, ttlMs: number = DEFAULT_TTL_MS): void {
  const raw = JSON.stringify({ value, expiresAt: Date.now() + ttlMs } satisfies CacheEntry)
  safeWrite(PREFIX + key, raw)
}
