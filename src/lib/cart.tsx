import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { PRODUCTS, productById } from '../data/products'

export interface CartLine {
  id: string
  qty: number
}

const CART_KEY = 'buloshka:cart:v1'
const MAX_QTY = 20

function loadCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((l): l is CartLine => !!l && typeof (l as CartLine).id === 'string')
      .map((l) => ({
        id: l.id,
        qty: Math.max(1, Math.min(MAX_QTY, Math.round(Number(l.qty) || 1))),
      }))
      .filter((l) => PRODUCTS.some((p) => p.id === l.id))
  } catch {
    return []
  }
}

export interface CartContextValue {
  lines: CartLine[]
  count: number
  subtotal: number
  add: (id: string, qty?: number) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
  qtyOf: (id: string) => number
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  /** registers the flying-mascot animation trigger, mounted by the basket button */
  registerBasket: (el: HTMLElement | null) => void
  getBasketRect: () => DOMRect | null
  lastAdded: string | null
  /** pulsing signal for the basket icon */
  bumpKey: number
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => (typeof window === 'undefined' ? [] : loadCart()))
  const [isOpen, setIsOpen] = useState(false)
  const [bumpKey, setBumpKey] = useState(0)
  const [lastAdded, setLastAdded] = useState<string | null>(null)
  const basketRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines))
    } catch {
      /* private mode — cart stays in memory */
    }
  }, [lines])

  // keep several tabs in sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === CART_KEY) setLines(loadCart())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const add = useCallback((id: string, qty = 1) => {
    if (!productById(id)) return
    setLines((prev) => {
      const found = prev.find((l) => l.id === id)
      if (found) {
        return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
      }
      return [...prev, { id, qty: Math.min(MAX_QTY, qty) }]
    })
    setLastAdded(id)
    setBumpKey((k) => k + 1)
    // let the basket shake even when nothing else re-renders
    window.setTimeout(() => setLastAdded((cur) => (cur === id ? null : cur)), 1600)
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, Math.round(qty)) } : l)),
    )
  }, [])

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id))
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const registerBasket = useCallback((el: HTMLElement | null) => {
    basketRef.current = el
  }, [])

  const getBasketRect = useCallback(() => basketRef.current?.getBoundingClientRect() ?? null, [])

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((s, l) => s + l.qty, 0)
    const subtotal = lines.reduce((s, l) => {
      const p = productById(l.id)
      return s + (p ? p.price * l.qty : 0)
    }, 0)
    return {
      lines,
      count,
      subtotal,
      add,
      setQty,
      remove,
      clear,
      qtyOf: (id: string) => lines.find((l) => l.id === id)?.qty ?? 0,
      isOpen,
      openCart,
      closeCart,
      registerBasket,
      getBasketRect,
      lastAdded,
      bumpKey,
    }
  }, [lines, isOpen, add, setQty, remove, clear, openCart, closeCart, registerBasket, getBasketRect, lastAdded, bumpKey])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}

export { MAX_QTY }
