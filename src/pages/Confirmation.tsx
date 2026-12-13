import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Icon } from '../components/ui'
import { findOrder, type PlacedOrder } from '../lib/order'
import { price } from '../lib/format'
import { img } from '../lib/asset'

const TEREKEV = 'Кранцплатц, 12 · Франкфурт'

export default function Confirmation() {
  const { number = '' } = useParams()
  const [order, setOrder] = useState<PlacedOrder | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setOrder(findOrder(number))
    setReady(true)
  }, [number])

  if (!ready) return null

  if (!order) {
    return (
      <div className="confirm">
        <div className="confirm__bg" />
        <div className="page">
          <div className="empty-state" style={{ marginTop: 40 }}>
            <div className="empty-state__art" aria-hidden="true">
              <Icon name="search" size={32} />
            </div>
            <h2>Заказ {number} не найден</h2>
            <p>Возможно, страница открыта в другом браузере или данные были очищены. Проверьте номер заказа в письме.</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link to="/track" className="btn btn--caramel">
                Проверить заказ
              </Link>
              <Link to="/catalog" className="btn btn--ghost">
                В каталог
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const isDelivery = order.customer.method === 'delivery'
  const created = new Date(order.createdAt)
  const fmt: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }

  return (
    <div className="confirm">
      <div className="confirm__bg" aria-hidden="true" />
      <div className="page">
        <div className="confirm__hero">
          <span className="confirm__check" aria-hidden="true">
            <Icon name="check" size={40} strokeWidth={2.2} />
          </span>
          <span className="eyebrow">Заказ принят</span>
          <h1>Спасибо, {order.customer.name.split(' ')[0]}!</h1>
          <p className="lead" style={{ textAlign: 'center' }}>
            Мы уже растапливаем масло и включаем печь. Номер заказа сохранён в этом браузере — по нему можно проверить
            статус.
          </p>
          <span className="confirm__number">
            Номер заказа <strong>{order.number}</strong>
          </span>
          <span style={{ fontSize: 12.5, color: 'var(--ink-faint)' }}>
            Оформлен {created.toLocaleString('ru-RU', fmt)} · {isDelivery ? 'доставка' : 'самовывоз'} ·{' '}
            {order.customer.time}
          </span>
        </div>

        <div className="confirm__grid">
          <div className="confirm__card">
            <h2>Что дальше</h2>
            <div className="confirm__steps">
              <div className="confirm__step is-done">
                <span className="confirm__step-dot">
                  <Icon name="check" size={14} />
                </span>
                <div>
                  <strong>Заказ оформлен</strong>
                  <span>Мы получили состав и адрес — {created.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
              <div className="confirm__step">
                <span className="confirm__step-dot">2</span>
                <div>
                  <strong>Позвоним для подтверждения</strong>
                  <span>
                    В течение 15 минут на номер {order.customer.phone || '—'}. Если что-то уточним — обязательно
                    напишем.
                  </span>
                </div>
              </div>
              <div className="confirm__step">
                <span className="confirm__step-dot">3</span>
                <div>
                  <strong>{isDelivery ? 'Соберём и привезём' : 'Соберём и будем ждать'}</strong>
                  <span>
                    {isDelivery
                      ? `Курьер приедет по адресу ${order.customer.address} в интервале «${order.customer.time}».`
                      : `Заказ будет ждать на полке у кассы: ${TEREKEV}.`}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="confirm__card">
            <h2>Состав заказа</h2>
            <div className="summary__lines" style={{ maxHeight: 'none' }}>
              {order.items.map((item) => (
                <div className="summary__line" key={item.id}>
                  <img src={img(item.image, 480)} alt="" width={48} height={48} loading="lazy" />
                  <div>
                    <strong>{item.name}</strong>
                    <span>
                      {item.qty} × {price(item.price)}
                    </span>
                  </div>
                  <em>{price(item.price * item.qty)}</em>
                </div>
              ))}
            </div>
            <div className="summary__totals">
              <div>
                <dt>Товары</dt>
                <dd>{price(order.subtotal)}</dd>
              </div>
              <div>
                <dt>{isDelivery ? 'Доставка' : 'Самовывоз'}</dt>
                <dd>{order.deliveryFee ? price(order.deliveryFee) : 'бесплатно'}</dd>
              </div>
              <div className="summary__grand">
                <dt>Итого</dt>
                <dd>{price(order.total)}</dd>
              </div>
            </div>
            {order.customer.comment && (
              <div className="pay-note" style={{ marginTop: 14 }}>
                <Icon name="sparkle" size={17} />
                <div>
                  <strong>Ваш комментарий:</strong> {order.customer.comment}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="confirm__actions">
          <Link to="/catalog" className="btn btn--lg">
            Заказать ещё <Icon name="arrow" size={18} />
          </Link>
          <Link to="/track" className="btn btn--ghost btn--lg">
            Проверить статус
          </Link>
          <Link to="/contact" className="btn btn--ghost btn--lg">
            Контакты пекарни
          </Link>
        </div>

        <p style={{ textAlign: 'center', marginTop: 26, fontSize: 12, color: 'var(--ink-faint)' }}>
          Демонстрационный заказ: оплата не была произведена, деньги не списаны.
        </p>
      </div>
    </div>
  )
}
