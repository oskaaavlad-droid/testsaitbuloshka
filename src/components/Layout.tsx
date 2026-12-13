import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Icon, Logo } from './ui'
import { useCart } from '../lib/cart'
import { itemsLabel, price } from '../lib/format'
import CartDrawer from './CartDrawer'
import MobileMenu from './MobileMenu'

const NAV = [
  { to: '/catalog', label: 'Каталог' },
  { to: '/story', label: 'Наша история' },
  { to: '/craft', label: 'Как мы готовим' },
  { to: '/reviews', label: 'Отзывы' },
  { to: '/contact', label: 'Контакты' },
]

export function BasketButton({ compact = false }: { compact?: boolean }) {
  const { count, openCart, registerBasket, bumpKey } = useCart()
  const ref = useRef<HTMLButtonElement | null>(null)
  const [bumped, setBumped] = useState(false)

  useLayoutEffect(() => {
    registerBasket(ref.current)
    return () => registerBasket(null)
  }, [registerBasket])

  // react to a mascot landing in the basket
  useEffect(() => {
    if (!bumpKey) return
    setBumped(false)
    const raf = requestAnimationFrame(() => setBumped(true))
    const t = window.setTimeout(() => setBumped(false), 800)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(t)
    }
  }, [bumpKey])

  useEffect(() => {
    const onLand = () => {
      setBumped(false)
      requestAnimationFrame(() => setBumped(true))
      window.setTimeout(() => setBumped(false), 800)
    }
    window.addEventListener('buloshka:basket-land', onLand)
    return () => window.removeEventListener('buloshka:basket-land', onLand)
  }, [])

  return (
    <button
      ref={ref}
      type="button"
      className="basket-btn"
      onClick={openCart}
      data-bumped={bumped ? 'true' : 'false'}
      aria-label={`Корзина: ${itemsLabel(count)}`}
    >
      <span className="basket-btn__icon">
        <Icon name="bag" size={21} strokeWidth={1.7} />
      </span>
      {!compact && <span className="basket-btn__label">Корзина</span>}
      <span className="basket-btn__count" aria-hidden="true">
        {count}
      </span>
      <span className="basket-btn__ring" aria-hidden="true" />
    </button>
  )
}

/* ------------------------------------------------------------------ */

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header__inner page">
          <Logo />
          <nav className="header__nav" aria-label="Основная навигация">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `header__link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header__actions">
            <Link to="/catalog" className="header__cta btn btn--sm">
              Заказать
            </Link>
            <div className="header__basket">
              <BasketButton />
            </div>
            <button
              type="button"
              className="header__burger"
              aria-label="Меню"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} items={NAV} />
    </>
  )
}

/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top page">
        <div className="footer__brand">
          <Logo />
          <p className="footer__pitch">
            Маленькая семейная пекарня на тихой улице. Три поколения, одна закваска и очень много масла.
          </p>
          <div className="footer__hours">
            <Icon name="clock" size={17} />
            <span>Пн–Пт 7:00–20:00 · Сб–Вс 8:00–21:00</span>
          </div>
        </div>

        <div className="footer__cols">
          <div>
            <h4>Пекарня</h4>
            <ul>
              <li>
                <Link to="/catalog">Каталог</Link>
              </li>
              <li>
                <Link to="/story">Наша история</Link>
              </li>
              <li>
                <Link to="/craft">Как мы готовим</Link>
              </li>
              <li>
                <Link to="/reviews">Отзывы</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Покупателям</h4>
            <ul>
              <li>
                <Link to="/contact#faq">Вопросы и ответы</Link>
              </li>
              <li>
                <Link to="/contact">Доставка и самовывоз</Link>
              </li>
              <li>
                <Link to="/track">Проверить заказ</Link>
              </li>
              <li>
                <Link to="/contact">Контакты</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Связаться</h4>
            <ul>
              <li>
                <a href="tel:+496912345678">+49 69 1234 56 78</a>
              </li>
              <li>
                <a href="mailto:hello@buloshka.eu">hello@buloshka.eu</a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer noopener">
                  Instagram
                </a>
              </li>
              <li>Frankfurt am Main, DE</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom page">
        <span>© {new Date().getFullYear()} Пекарня «Булошка». Демонстрационный проект.</span>
        <span className="footer__made">
          Сделано с мукой, маслом и <span className="hand">любовью</span>
        </span>
      </div>
      <div className="footer__marquee" aria-hidden="true">
        <div className="footer__marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              свежий хлеб · ручная работа · семейные рецепты · с 1987 года · свежий хлеб · ручная работа · семейные
              рецепты · с 1987 года ·
            </span>
          ))}
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */

export function Layout({ children }: { children: React.ReactNode }) {
  const { isOpen, closeCart, getBasketRect, count, lines, subtotal, setQty, remove, openCart } = useCart()
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <CartDrawer
        open={isOpen}
        onClose={closeCart}
        getBasketRect={getBasketRect}
        lines={lines}
        subtotal={subtotal}
        setQty={setQty}
        remove={remove}
      />
      {count > 0 && !isOpen && (
        <div className="basket-fab">
          <button type="button" className="basket-btn" onClick={openCart} aria-label={`Открыть корзину, ${itemsLabel(count)}`}>
            <span className="basket-btn__icon">
              <Icon name="bag" size={21} strokeWidth={1.7} />
            </span>
            <span className="basket-btn__count">{count}</span>
            <span className="basket-btn__label">{price(subtotal)}</span>
          </button>
        </div>
      )}
    </>
  )
}

export default Layout
