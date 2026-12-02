export function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  const size = digits.length

  if (size === 0) return ''
  if (size <= 2) return `(${digits}`

  const areaCode = digits.slice(0, 2)
  const rest = digits.slice(2)

  if (size <= 6) return `(${areaCode}) ${rest}`

  const part1Size = size <= 10 ? 4 : 5
  const part1 = rest.slice(0, part1Size)
  const part2 = rest.slice(part1Size)

  return `(${areaCode}) ${part1}-${part2}`
}

export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function normalizeUrl(url: string): string {
  const value = url.trim()

  if (value === '') return ''
  if (/^https?:\/\//i.test(value)) return value

  return `https://${value}`
}
