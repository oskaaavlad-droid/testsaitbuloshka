import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { Icon } from './ui'
import { productById } from '../data/products'
import { itemsLabel, price } from '../lib/format'
import type { CartLine } from '../lib/cart'
import { DELIVERY_FEE, FREE_DELIVERY_FROM } from '../lib/order'
import { img } from '../lib/asset'

function CartThumb({ id }: { id: string }) {
  const product = productById(id)
  if (!product) return null
  return (
    <span className="cart-line__thumb">
      <img src={img(product.image, 480)} alt="" loading="lazy" width={72} height={72} />
    </span>
  )
}

export function CartDrawer({
  open,
  onClose,
  getBasketRect,
  lines,
  subtotal,
  setQty,
  remove,
}: {
  open: boolean
  onClose: () => void
  getBasketRect: () => DOMRect | null
  lines: CartLine[]
  subtotal: number
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
}) {
  const overlay = useRef<HTMLDivElement | null>(null)
  const panel = useRef<HTMLDivElement | null>(null)
  const closeBtn = useRef<HTMLButtonElement | null>(null)
  const firstRender = useRef(true)

  const count = lines.reduce((s, l) => s + l.qty, 0)
  const remaining = Math.max(0, FREE_DELIVERY_FROM - subtotal)
  const progress = Math.min(1, subtotal / FREE_DELIVERY_FROM)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (open) {
      document.body.classList.add('no-scroll')
      const basket = getBasketRect()
      const isMobile = window.innerWidth <= 860

      if (reduce || !basket || isMobile) {
        gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' })
        gsap.fromTo(
          panel.current,
          { xPercent: 100, opacity: 0.6 },
          { xPercent: 0, opacity: 1, duration: 0.65, ease: 'power4.out' },
        )
      } else {
        // morph feel: the panel grows out of the basket button
        gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' })
        gsap.fromTo(
          panel.current,
          {
            xPercent: 100,
            scale: 0.92,
            y: basket.top - window.innerHeight * 0.2,
            transformOrigin: '100% 0%',
            opacity: 0.4,
          },
          { xPercent: 0, scale: 1, y: 0, opacity: 1, duration: 0.7, ease: 'power4.out' },
        )
      }
      firstRender.current = false
      window.setTimeout(() => closeBtn.current?.focus(), 260)
    } else {
      document.body.classList.remove('no-scroll')
      if (firstRender.current) return
      gsap.to(overlay.current, { opacity: 0, duration: 0.28, ease: 'power1.in' })
      gsap.to(panel.current, { xPercent: 100, opacity: 0.5, duration: 0.4, ease: 'power3.in' })
    }
    return () => {
      document.body.classList.remove('no-scroll')
    }
  }, [open, getBasketRect])

  // close on escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div className={`cart ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="cart__overlay" ref={overlay} onClick={onClose} />
      <aside
        className="cart__panel"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Корзина"
        inert={!open ? true : undefined}
      >
        <header className="cart__head">
          <div>
            <span className="eyebrow">Ваш заказ</span>
            <h2 className="cart__title">
              Корзина <span className="cart__count">{count ? itemsLabel(count) : 'пока пусто'}</span>
            </h2>
          </div>
          <button ref={closeBtn} type="button" className="cart__close" onClick={onClose} aria-label="Закрыть корзину">
            <Icon name="close" size={20} />
          </button>
        </header>

        {lines.length > 0 && (
          <div className="cart__progress">
            <div className="cart__progress-copy">
              {remaining > 0 ? (
                <span>
                  До бесплатной доставки ещё <strong>{price(remaining)}</strong>
                </span>
              ) : (
                <span className="cart__progress-done">
                  <Icon name="check" size={15} /> Доставка бесплатно — ура!
                </span>
              )}
            </div>
            <div className="cart__progress-bar">
              <span style={{ transform: `scaleX(${progress})` }} />
            </div>
          </div>
        )}

        <div className="cart__body">
          {lines.length === 0 ? (
            <div className="cart__empty">
              <div className="cart__empty-art" aria-hidden="true">
                <svg viewBox="0 0 120 120" width="112" height="112" fill="none">
                  <ellipse cx="60" cy="106" rx="34" ry="6" fill="#C98C4F" opacity=".16" />
                  <path d="M22 66c2-21 18-36 38-36s36 15 38 36c-8 7-15 2-22 2-5 0-10 5-16 5s-11-5-16-5c-7 0-14 5-22-2Z" fill="#E8C79A" stroke="#B1773C" strokeWidth="2.4" />
                  <circle cx="50" cy="58" r="3" fill="#3A2113" />
                  <circle cx="70" cy="58" r="3" fill="#3A2113" />
                  <path d="M55 66c2 3 8 3 10 0" stroke="#3A2113" strokeWidth="2.2" strokeLinecap="round" />
                  <ellipse cx="44" cy="65" rx="4" ry="2.4" fill="#E2706A" opacity=".5" />
                  <ellipse cx="76" cy="65" rx="4" ry="2.4" fill="#E2706A" opacity=".5" />
                </svg>
              </div>
              <h3>Корзина ждёт первую булочку</h3>
              <p>Загляните в каталог — там 23 тёплых варианта, и каждый умеет махать ручками.</p>
              <Link to="/catalog" className="btn btn--caramel" onClick={onClose}>
                В каталог <Icon name="arrow" size={18} />
              </Link>
            </div>
          ) : (
            <ul className="cart__lines">
              {lines.map((line) => {
                const p = productById(line.id)
                if (!p) return null
                return (
                  <li className="cart-line" key={line.id}>
                    <Link to={`/product/${p.id}`} onClick={onClose} className="cart-line__link">
                      <CartThumb id={line.id} />
                    </Link>
                    <div className="cart-line__main">
                      <Link to={`/product/${p.id}`} onClick={onClose} className="cart-line__name">
                        {p.name}
                      </Link>
                      <span className="cart-line__unit">{price(p.price)} / шт · {p.weight}</span>
                      <div className="cart-line__bottom">
                        <div className="stepper stepper--sm">
                          <button
                            type="button"
                            onClick={() => setQty(line.id, line.qty - 1)}
                            aria-label={`Уменьшить количество: ${p.name}`}
                          >
                            <Icon name="minus" size={15} />
                          </button>
                          <span aria-live="polite">{line.qty}</span>
                          <button
                            type="button"
                            onClick={() => setQty(line.id, line.qty + 1)}
                            aria-label={`Увеличить количество: ${p.name}`}
                          >
                            <Icon name="plus" size={15} />
                          </button>
                        </div>
                        <strong className="cart-line__sum">{price(p.price * line.qty)}</strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cart-line__remove"
                      onClick={() => remove(line.id)}
                      aria-label={`Удалить ${p.name}`}
                    >
                      <Icon name="trash" size={17} />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <footer className="cart__foot">
            <dl className="cart__totals">
              <div>
                <dt>Товары</dt>
                <dd>{price(subtotal)}</dd>
              </div>
              <div>
                <dt>Доставка</dt>
                <dd>{subtotal >= FREE_DELIVERY_FROM ? 'бесплатно' : `от ${price(DELIVERY_FEE)}`}</dd>
              </div>
              <div className="cart__total">
                <dt>Итого</dt>
                <dd>{price(subtotal)}</dd>
              </div>
            </dl>
            <Link to="/checkout" className="btn btn--lg cart__checkout" onClick={onClose}>
              Оформить заказ <Icon name="arrow" size={19} />
            </Link>
            <button type="button" className="cart__continue" onClick={onClose}>
              Продолжить выбирать
            </button>
          </footer>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
