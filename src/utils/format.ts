export function formatPrice(price: string): string | undefined {
  return price ? `${price} €` : undefined
}

// Los specs del API llegan como string, array de strings o vacíos.
export function formatSpec(value: string | string[] | undefined): string {
  const text = Array.isArray(value) ? value.filter(Boolean).join(', ') : value
  return text?.trim() ? text : '—'
}
