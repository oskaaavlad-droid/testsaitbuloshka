import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Icon } from './ui'

export function MobileMenu({
  open,
  onClose,
  items,
}: {
  open: boolean
  onClose: () => void
  items: { to: string; label: string }[]
}) {
  useEffect(() => {
    if (!open) return
    document.body.classList.add('no-scroll')
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('no-scroll')
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <div className={`mmenu ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open ? true : undefined}>
      <div className="mmenu__overlay" onClick={onClose} />
      <div className="mmenu__panel" role="dialog" aria-modal="true" aria-label="Меню">
        <div className="mmenu__head">
          <span className="mmenu__title hand">Куда пойдём?</span>
          <button type="button" className="cart__close" onClick={onClose} aria-label="Закрыть меню">
            <Icon name="close" size={20} />
          </button>
        </div>
        <nav className="mmenu__nav">
          {items.map((item, i) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              style={{ transitionDelay: `${80 + i * 45}ms` }}
              className={({ isActive }) => (isActive ? 'is-active' : '')}
            >
              <span>{item.label}</span>
              <Icon name="arrow" size={18} />
            </NavLink>
          ))}
        </nav>
        <div className="mmenu__foot">
          <a href="tel:+496912345678" className="mmenu__phone">
            <Icon name="phone" size={17} /> +49 69 1234 56 78
          </a>
          <p>Франкфурт · Пн–Пт 7:00–20:00</p>
        </div>
      </div>
    </div>
  )
}

export default MobileMenu
