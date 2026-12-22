export const rateOptions = [
  { value: 'g/m2', label: 'g per m²', kind: 'kg', multiplier: 1 / 1000 },
  { value: 'g/100m2', label: 'g per 100 m²', kind: 'kg', multiplier: 1 / 100000 },
  { value: 'kg/100m2', label: 'kg per 100 m²', kind: 'kg', multiplier: 1 / 100 },
  { value: 'kg/ha', label: 'kg per hectare', kind: 'kg', multiplier: 1 / 10000 },
  { value: 'ml/m2', label: 'mL per m²', kind: 'L', multiplier: 1 / 1000 },
  { value: 'ml/100m2', label: 'mL per 100 m²', kind: 'L', multiplier: 1 / 100000 },
  { value: 'l/100m2', label: 'L per 100 m²', kind: 'L', multiplier: 1 / 100 },
  { value: 'l/ha', label: 'L per hectare', kind: 'L', multiplier: 1 / 10000 },
  { value: 'ml/l', label: 'mL per L of water', kind: 'L', multiplier: 0 },
] as const

export type RateUnit = typeof rateOptions[number]['value']

export function positive(value: string): number | null {
  if (!value.trim()) return null
  const n = Number(value)
  return Number.isFinite(n) && n > 0 ? n : null
}

function nonNegative(value: string): number | null {
  if (!value.trim()) return null
  const n = Number(value)
  return Number.isFinite(n) && n >= 0 ? n : null
}

function optionalCost(value: string): number | null {
  return value.trim() ? nonNegative(value) : 0
}

export function calculateQuantity(areaText: string, rateText: string, unit: RateUnit, carrierText: string) {
  const area = positive(areaText)
  const rate = positive(rateText)
  const option = rateOptions.find((entry) => entry.value === unit)
  if (area === null || rate === null || !option) return null
  const carrier = unit === 'ml/l' ? positive(carrierText) : null
  if (unit === 'ml/l' && carrier === null) return null
  const water = carrier === null ? null : area * carrier / 100
  const amount = water === null ? area * rate * option.multiplier : water * rate / 1000
  if (!Number.isFinite(amount) || amount <= 0 || (water !== null && !Number.isFinite(water))) return null
  return { amount, unit: option.kind, water, area, rate, rateLabel: option.label }
}

export function calculateQuote(amount: number, packSizeText: string, packPriceText: string, hoursText: string, hourlyText: string, fixedText: string, markupText: string) {
  const packSize = positive(packSizeText)
  const packPrice = nonNegative(packPriceText)
  const hours = optionalCost(hoursText)
  const hourly = optionalCost(hourlyText)
  const fixed = optionalCost(fixedText)
  const markup = optionalCost(markupText)
  if (!Number.isFinite(amount) || amount <= 0 || packSize === null || packPrice === null || hours === null || hourly === null || fixed === null || markup === null) return null
  if (Boolean(hoursText.trim()) !== Boolean(hourlyText.trim())) return null
  const roundMoney = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100
  const packs = Math.max(1, Math.ceil(amount / packSize - 1e-10))
  const material = roundMoney(amount / packSize * packPrice)
  const purchase = roundMoney(packs * packPrice)
  const labour = roundMoney(hours * hourly)
  const fixedCost = roundMoney(fixed)
  const subtotal = roundMoney(material + labour + fixedCost)
  const markupAmount = roundMoney(subtotal * markup / 100)
  const total = roundMoney(subtotal + markupAmount)
  if (![packs, material, purchase, labour, subtotal, total].every(Number.isFinite)) return null
  return { packs, material, purchase, labour, fixed: fixedCost, subtotal, markupAmount, total }
}
