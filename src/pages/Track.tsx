import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../components/ui'
import { readOrders, type PlacedOrder } from '../lib/order'
import { price } from '../lib/format'

export default function Track() {
  const [value, setValue] = useState('')
  const [result, setResult] = useState<PlacedOrder | null>(null)
  const [searched, setSearched] = useState(false)
  const [orders] = useState<PlacedOrder[]>(() => readOrders())

  const lookup = (e: React.FormEvent) => {
    e.preventDefault()
    const number = value.trim().toUpperCase()
    const found = orders.find((o) => o.number.toUpperCase() === number || o.number.toUpperCase().replace('BUL-', '') === number)
    setResult(found ?? null)
    setSearched(true)
  }

  return (
    <div className="track">
      <div className="page">
        <nav className="crumbs" aria-label="Хлебные крошки">
          <Link to="/">Главная</Link>
          <span>/</span>
          <span>Проверить заказ</span>
        </nav>
        <span className="eyebrow" style={{ marginTop: 14 }}>Статус заказа</span>
        <h1 style={{ fontSize: 'clamp(30px, 4.4vw, 52px)', marginTop: 10 }}>Где моя выпечка?</h1>
        <p className="lead" style={{ marginTop: 10 }}>
          Введите номер заказа, например BUL-1042. Он сохраняется в этом браузере после оформления.
        </p>

        <div className="track__card">
          <form className="track__form" onSubmit={lookup}>
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="BUL-1042"
              aria-label="Номер заказа"
              required
            />
            <button type="submit" className="btn">
              Найти <Icon name="search" size={17} />
            </button>
          </form>

          <div className="track__result">
            {searched && !result && (
              <div className="track__empty">
                Заказ с таким номером не найден в этом браузере. Заказы хранятся локально — проверьте номер или позвоните
                нам: <a href="tel:+496912345678" style={{ color: 'var(--caramel-600)', fontWeight: 700 }}>+49 69 1234 56 78</a>.
              </div>
            )}
            {!searched && orders.length > 0 && (
              <div>
                <p style={{ fontSize: 13, color: 'var(--ink-faint)' }}>Ваши последние заказы:</p>
                <div className="track__list">
                  {orders.slice(0, 5).map((o) => (
                    <button key={o.number} type="button" className="track__row" onClick={() => { setValue(o.number); setResult(o); setSearched(true) }}>
                      <span>{o.number}</span>
                      <span>{price(o.total)}</span>
                      <Icon name="arrow" size={15} />
                    </button>
                  ))}
                </div>
              </div>
            )}
            {result && (
              <div>
                <div className="pay-note" style={{ marginBottom: 14 }}>
                  <Icon name="check" size={17} />
                  <div>
                    <strong>Заказ {result.number} принят.</strong> Мы печём его к выбранному времени.
                  </div>
                </div>
                <div className="summary__totals">
                  <div>
                    <dt>Дата</dt>
                    <dd>{new Date(result.createdAt).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}</dd>
                  </div>
                  <div>
                    <dt>Способ</dt>
                    <dd>{result.customer.method === 'delivery' ? 'Доставка' : 'Самовывоз'}</dd>
                  </div>
                  <div>
                    <dt>Время</dt>
                    <dd>{result.customer.time}</dd>
                  </div>
                  <div>
                    <dt>Позиций</dt>
                    <dd>{result.items.reduce((s, i) => s + i.qty, 0)}</dd>
                  </div>
                  <div className="summary__grand">
                    <dt>Итого</dt>
                    <dd>{price(result.total)}</dd>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
                  <Link to={`/order/${result.number}`} className="btn btn--sm">Детали заказа</Link>
                  <Link to="/catalog" className="btn btn--ghost btn--sm">Заказать ещё</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
