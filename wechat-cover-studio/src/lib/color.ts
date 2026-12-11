function parseToRGBA(color: string) {
  const el = document.createElement('div')
  el.style.color = color
  document.body.appendChild(el)
  const c = getComputedStyle(el).color
  document.body.removeChild(el)

  const m = c.match(/rgba?\(([^)]+)\)/)
  if (!m) return null
  const parts = m[1].split(',').map((s) => parseFloat(s.trim()))
  return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] ?? 1 }
}

export function isSameColor(a: string, b: string, ignoreAlpha = false): boolean {
  if (typeof document === 'undefined') return false // for ssr
  if (a.toLowerCase() === b.toLowerCase()) return true

  const ca = parseToRGBA(a)
  const cb = parseToRGBA(b)
  if (!ca || !cb) return false
  return ca.r === cb.r && ca.g === cb.g && ca.b === cb.b && (ignoreAlpha || ca.a === cb.a)
}
