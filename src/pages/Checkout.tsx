import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Icon } from '../components/ui'
import { productById } from '../data/products'
import { price } from '../lib/format'
import { useCart } from '../lib/cart'
import { orderGateway, quoteDelivery, type OrderMethod } from '../lib/order'
import { img } from '../lib/asset'

interface FormState {
  name: string
  phone: string
  method: OrderMethod
  address: string
  comment: string
  time: string
}

type Errors = Partial<Record<keyof FormState, string>>

const TIME_SLOTS = ['Как можно скорее', 'Сегодня 12:00–14:00', 'Сегодня 16:00–18:00', 'Завтра 8:00–10:00', 'Завтра 12:00–14:00']

function validate(form: FormState): Errors {
  const errors: Errors = {}
  if (form.name.trim().length < 2) errors.name = 'Как к вам обращаться? Минимум 2 буквы.'
  const digits = form.phone.replace(/\D/g, '')
  if (digits.length < 10) errors.phone = 'Введите телефон полностью — минимум 10 цифр.'
  if (form.method === 'delivery') {
    if (form.address.trim().length < 8) errors.address = 'Укажите улицу, дом и квартиру — минимум 8 символов.'
  }
  if (form.comment.length > 400) errors.comment = 'Комментарий слишком длинный (максимум 400 символов).'
  return errors
}

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 12)
  if (!digits) return ''
  const d = digits.startsWith('49') ? digits.slice(2) : digits.startsWith('0') ? digits.slice(1) : digits
  const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9), d.slice(9, 12)].filter(Boolean)
  return '+' + (digits.startsWith('49') ? '49 ' : '') + parts.join(' ')
}

export default function Checkout() {
  const navigate = useNavigate()
  const { lines, subtotal, clear } = useCart()
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    method: 'pickup',
    address: '',
    comment: '',
    time: TIME_SLOTS[0],
  })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const quote = useMemo(() => quoteDelivery(subtotal), [subtotal])
  const deliveryFee = form.method === 'delivery' ? quote.fee : 0
  const total = subtotal + deliveryFee
  const count = lines.reduce((s, l) => s + l.qty, 0)

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (touched[key]) {
      setErrors(validate({ ...form, [key]: value }))
    }
  }

  const blur = (key: keyof FormState) => {
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors(validate(form))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    setTouched({ name: true, phone: true, address: true, comment: true })
    if (Object.keys(nextErrors).length > 0) {
      const first = document.querySelector<HTMLElement>('.field.has-error input, .field.has-error textarea')
      first?.focus()
      return
    }
    setSubmitting(true)
    setSubmitError(null)
    try {
      const items = lines.map((l) => {
        const p = productById(l.id)!
        return { id: p.id, name: p.name, price: p.price, qty: l.qty, image: p.image }
      })
      const { number } = await orderGateway.submit({
        createdAt: new Date().toISOString(),
        items,
        customer: form,
        subtotal,
        deliveryFee,
        total,
      })
      clear()
      navigate(`/order/${number}`, { replace: true })
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Не удалось оформить заказ. Попробуйте ещё раз.')
    } finally {
      setSubmitting(false)
    }
  }

  if (lines.length === 0) {
    return (
      <div className="checkout">
        <div className="page">
          <div className="empty-state" style={{ marginTop: 40 }}>
            <div className="empty-state__art" aria-hidden="true">
              <Icon name="bag" size={32} />
            </div>
            <h2>Корзина пуста</h2>
            <p>Сначала выберите что-нибудь тёплое — например, коричную булочку или круассан с миндалём.</p>
            <Link to="/catalog" className="btn btn--caramel">
              В каталог <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout">
      <div className="page">
        <nav className="crumbs" aria-label="Хлебные крошки">
          <Link to="/">Главная</Link>
          <span>/</span>
          <Link to="/catalog">Каталог</Link>
          <span>/</span>
          <span>Оформление заказа</span>
        </nav>
        <span className="eyebrow" style={{ marginTop: 12 }}>
          Почти готово
        </span>
        <h1 style={{ fontSize: 'clamp(30px, 4.4vw, 52px)', marginTop: 10 }}>Оформление заказа</h1>
        <p className="lead" style={{ marginTop: 10 }}>
          Заполните данные — мы подтвердим заказ звонком и начнём печь. Это демонстрационный заказ, оплата не
          списывается.
        </p>

        <div className="checkout__layout">
          <form className="checkout__form" onSubmit={onSubmit} noValidate>
            <div className="form-block">
              <h2 className="form-block__title">
                <span className="form-block__step">1</span> Кому печём?
              </h2>
              <div className={`field ${touched.name && errors.name ? 'has-error' : ''}`}>
                <label htmlFor="name">Имя</label>
                <input
                  id="name"
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  onBlur={() => blur('name')}
                  placeholder="Анна"
                  autoComplete="given-name"
                  aria-invalid={!!(touched.name && errors.name)}
                />
                {touched.name && errors.name && (
                  <span className="field__error">
                    <Icon name="close" size={12} /> {errors.name}
                  </span>
                )}
              </div>
              <div className={`field ${touched.phone && errors.phone ? 'has-error' : ''}`}>
                <label htmlFor="phone">Телефон</label>
                <input
                  id="phone"
                  value={form.phone}
                  onChange={(e) => set('phone', formatPhone(e.target.value))}
                  onBlur={() => blur('phone')}
                  placeholder="+49 170 123 45 67"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-invalid={!!(touched.phone && errors.phone)}
                />
                {touched.phone && errors.phone && (
                  <span className="field__error">
                    <Icon name="close" size={12} /> {errors.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="form-block">
              <h2 className="form-block__title">
                <span className="form-block__step">2</span> Как получите?
              </h2>
              <div className="choice" role="radiogroup" aria-label="Способ получения">
                <label className={`choice__opt ${form.method === 'pickup' ? 'is-selected' : ''}`}>
                  <input
                    type="radio"
                    name="method"
                    value="pickup"
                    checked={form.method === 'pickup'}
                    onChange={() => set('method', 'pickup')}
                  />
                  <span className="choice__dot" aria-hidden="true" />
                  <span className="choice__text">
                    <strong>Самовывоз</strong>
                    <span>Кранцплатц 12 · бесплатно</span>
                  </span>
                </label>
                <label className={`choice__opt ${form.method === 'delivery' ? 'is-selected' : ''}`}>
                  <input
                    type="radio"
                    name="method"
                    value="delivery"
                    checked={form.method === 'delivery'}
                    onChange={() => set('method', 'delivery')}
                  />
                  <span className="choice__dot" aria-hidden="true" />
                  <span className="choice__text">
                    <strong>Доставка</strong>
                    <span>{quote.fee ? `${price(quote.fee)} · до 70 мин` : 'бесплатно от 2 500 ₽'}</span>
                  </span>
                </label>
              </div>

              {form.method === 'delivery' && (
                <div className={`field ${touched.address && errors.address ? 'has-error' : ''}`}>
                  <label htmlFor="address">Адрес доставки</label>
                  <input
                    id="address"
                    value={form.address}
                    onChange={(e) => set('address', e.target.value)}
                    onBlur={() => blur('address')}
                    placeholder="Улица, дом, квартира"
                    autoComplete="street-address"
                    aria-invalid={!!(touched.address && errors.address)}
                  />
                  {touched.address && errors.address && (
                    <span className="field__error">
                      <Icon name="close" size={12} /> {errors.address}
                    </span>
                  )}
                  <span style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>
                    Доставляем: {quote.zone}. Доставка {quote.eta}.
                  </span>
                </div>
              )}

              <div className="field">
                <label htmlFor="time">Когда удобно?</label>
                <select
                  id="time"
                  value={form.time}
                  onChange={(e) => set('time', e.target.value)}
                  style={{
                    height: 50,
                    borderRadius: 13,
                    border: '1.5px solid var(--line-strong)',
                    background: '#fff',
                    padding: '0 16px',
                    fontSize: 15,
                    color: 'var(--choco)',
                  }}
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-block">
              <h2 className="form-block__title">
                <span className="form-block__step">3</span> Что-то ещё?
              </h2>
              <div className={`field ${errors.comment ? 'has-error' : ''}`}>
                <label htmlFor="comment">Комментарий к заказу</label>
                <textarea
                  id="comment"
                  value={form.comment}
                  onChange={(e) => set('comment', e.target.value)}
                  onBlur={() => blur('comment')}
                  placeholder="Например: нарезать хлеб, добавить ленту на коробку, позвонить за 10 минут"
                  maxLength={400}
                />
                <span style={{ fontSize: 11.5, color: 'var(--ink-faint)', textAlign: 'right' }}>
                  {form.comment.length}/400
                </span>
                {errors.comment && (
                  <span className="field__error">
                    <Icon name="close" size={12} /> {errors.comment}
                  </span>
                )}
              </div>

              <div className="pay-note">
                <Icon name="sparkle" size={18} />
                <div>
                  <strong>Демонстрационная оплата.</strong> Мы не списываем деньги и не запрашиваем данные карты. Заказ
                  сохранится локально и появится на странице подтверждения — оплата происходит в пекарне.
                </div>
              </div>
            </div>

            {submitError && (
              <div className="form-error" role="alert">
                <Icon name="close" size={16} /> {submitError}
              </div>
            )}

            <div className="checkout__submit">
              <button type="submit" className="btn btn--lg" disabled={submitting}>
                {submitting ? (
                  <>
                    Оформляем… <span className="spinner" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Оформить заказ · {price(total)} <Icon name="arrow" size={19} />
                  </>
                )}
              </button>
            </div>
          </form>

          <aside className="summary" aria-label="Ваш заказ">
            <h2 className="summary__title">
              Ваш заказ
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-faint)', marginLeft: 8 }}>
                {count} шт.
              </span>
            </h2>
            <div className="summary__lines">
              {lines.map((l) => {
                const p = productById(l.id)
                if (!p) return null
                return (
                  <div className="summary__line" key={l.id}>
                    <img src={img(p.image, 480)} alt="" width={48} height={48} loading="lazy" />
                    <div>
                      <strong>{p.name}</strong>
                      <span>
                        {l.qty} × {price(p.price)}
                      </span>
                    </div>
                    <em>{price(p.price * l.qty)}</em>
                  </div>
                )
              })}
            </div>
            <div className="summary__totals">
              <div>
                <dt>Товары</dt>
                <dd>{price(subtotal)}</dd>
              </div>
              <div>
                <dt>{form.method === 'delivery' ? 'Доставка' : 'Самовывоз'}</dt>
                <dd>{deliveryFee ? price(deliveryFee) : 'бесплатно'}</dd>
              </div>
              <div className="summary__grand">
                <dt>Итого</dt>
                <dd>{price(total)}</dd>
              </div>
            </div>
            {form.method === 'delivery' && quote.fee > 0 && (
              <div className="summary__free">
                <Icon name="truck" size={17} />
                Добавьте ещё {price(2500 - subtotal)} — и доставка станет бесплатной.
              </div>
            )}
            <p style={{ marginTop: 14, fontSize: 11.5, color: 'var(--ink-faint)', lineHeight: 1.6 }}>
              Нажимая «Оформить заказ», вы соглашаетесь с условиями обработки данных. Это демонстрационный проект
              пекарни «Булошка».
            </p>
          </aside>
        </div>
      </div>
    </div>
  )
}
