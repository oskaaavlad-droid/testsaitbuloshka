const rub = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 })

export const price = (value: number) => `${rub.format(value)} ₽`

export const plural = (n: number, one: string, few: string, many: string) => {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few
  return many
}

export const itemsLabel = (n: number) => `${n} ${plural(n, 'товар', 'товара', 'товаров')}`

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
