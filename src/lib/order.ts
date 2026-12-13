export type OrderMethod = 'pickup' | 'delivery'

export interface OrderItem {
  id: string
  name: string
  price: number
  qty: number
  image: string
}

export interface CustomerDetails {
  name: string
  phone: string
  method: OrderMethod
  address: string
  comment: string
  time: string
}

export interface PlacedOrder {
  number: string
  createdAt: string
  items: OrderItem[]
  customer: CustomerDetails
  subtotal: number
  deliveryFee: number
  total: number
}

export interface DeliveryQuote {
  fee: number
  freeFrom: number
  eta: string
  zone: string
}

export const FREE_DELIVERY_FROM = 2500
export const DELIVERY_FEE = 250

export function quoteDelivery(subtotal: number): DeliveryQuote {
  return {
    fee: subtotal >= FREE_DELIVERY_FROM || subtotal === 0 ? 0 : DELIVERY_FEE,
    freeFrom: FREE_DELIVERY_FROM,
    eta: '40–70 минут',
    zone: 'Франкфурт и ближайшие пригороды',
  }
}

/* ------------------------------------------------------------------ */
/*  Order gateway — the single seam where a real backend plugs in.     */
/* ------------------------------------------------------------------ */

export interface OrderGateway {
  submit(order: Omit<PlacedOrder, 'number'>): Promise<{ number: string }>
}

const ORDERS_KEY = 'buloshka:orders'

/**
 * Demo gateway. It does NOT pretend to charge money — it persists the order in
 * localStorage so the confirmation page survives a reload and the bakery can
 * pick it up. Swap `orderGateway` for an HTTP implementation to go live.
 */
export const localOrderGateway: OrderGateway = {
  async submit(order) {
    await new Promise((r) => setTimeout(r, 850))
    if (!navigator.onLine) {
      throw new Error('Похоже, нет соединения. Проверьте интернет и попробуйте ещё раз.')
    }
    const existing = readOrders()
    const number = `BUL-${String(existing.length + 1042).padStart(4, '0')}`
    const placed: PlacedOrder = { ...order, number }
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify([{ ...placed, raw: undefined }, ...existing].slice(0, 30)))
    } catch {
      /* storage full / private mode — the order is still confirmed in-session */
    }
    return { number }
  },
}

export function readOrders(): PlacedOrder[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY)
    return raw ? (JSON.parse(raw) as PlacedOrder[]) : []
  } catch {
    return []
  }
}

export function findOrder(number: string): PlacedOrder | null {
  return readOrders().find((o) => o.number === number) ?? null
}

/** swap this to point at a real API, e.g. `fetch('/api/orders', …)` */
export const orderGateway: OrderGateway = localOrderGateway
