import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Accordion, Icon, Reveal } from '../components/ui'
import { FAQS } from '../data/products'

const HOURS = [
  { day: 'Понедельник', time: '7:00 — 20:00', idx: 1 },
  { day: 'Вторник', time: '7:00 — 20:00', idx: 2 },
  { day: 'Среда', time: '7:00 — 20:00', idx: 3 },
  { day: 'Четверг', time: '7:00 — 20:00', idx: 4 },
  { day: 'Пятница', time: '7:00 — 20:00', idx: 5 },
  { day: 'Суббота', time: '8:00 — 21:00', idx: 6 },
  { day: 'Воскресенье', time: '8:00 — 21:00', idx: 0 },
]

function MapIllustration() {
  return (
    <svg className="map-card__svg" viewBox="0 0 640 380" role="img" aria-label="Схематичная карта: пекарня на Кранцплатц, 12">
      <defs>
        <linearGradient id="mapBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6ecd9" />
          <stop offset="1" stopColor="#efe0c4" />
        </linearGradient>
        <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0v40" fill="none" stroke="#d8c3a0" strokeWidth="1" opacity=".35" />
        </pattern>
      </defs>
      <rect width="640" height="380" fill="url(#mapBg)" />
      <rect width="640" height="380" fill="url(#mapGrid)" />
      {/* park */}
      <path d="M40 250h140v90H40z" fill="#cfd8bd" opacity=".8" rx="12" />
      <circle cx="78" cy="288" r="12" fill="#a8b891" />
      <circle cx="112" cy="308" r="16" fill="#a8b891" />
      <circle cx="146" cy="284" r="10" fill="#a8b891" />
      {/* blocks */}
      <g fill="#fbf4e7" stroke="#e0cdaa" strokeWidth="1.5">
        <rect x="248" y="34" width="120" height="86" rx="10" />
        <rect x="404" y="34" width="150" height="86" rx="10" />
        <rect x="248" y="180" width="120" height="120" rx="10" />
        <rect x="404" y="180" width="150" height="120" rx="10" />
        <rect x="40" y="34" width="150" height="140" rx="10" />
      </g>
      {/* streets */}
      <g stroke="#e6d4b2" strokeWidth="18" strokeLinecap="round">
        <path d="M0 152h640" />
        <path d="M214 0v380" />
        <path d="M386 0v380" />
        <path d="M0 340h640" />
      </g>
      <g stroke="#c9a878" strokeWidth="1.4" strokeDasharray="7 9" opacity=".65">
        <path d="M0 152h640" />
        <path d="M214 0v380" />
        <path d="M386 0v380" />
      </g>
      {/* river */}
      <path d="M0 238c70 26 130-16 196 6s120 44 200 18 150-10 244 8" stroke="#b9d2d4" strokeWidth="22" fill="none" opacity=".5" strokeLinecap="round" />
      {/* plaza */}
      <circle cx="386" cy="152" r="34" fill="#f3e3c8" stroke="#dcc29b" strokeWidth="1.5" />
      {/* bakery marker */}
      <g transform="translate(386 152)">
        <circle r="30" fill="#4a2e1c" opacity=".12" />
        <circle r="24" fill="#c98c4f" />
        <path d="M-11 4c0-8 5-14 11-14s11 6 11 14c-2 2-4 0-6 0-2 0-3 2-5 2s-3-2-5-2c-2 0-4 2-6 0Z" fill="#fdf5e6" />
        <circle cx="-3.5" cy="0" r="1.4" fill="#4a2e1c" />
        <circle cx="3.5" cy="0" r="1.4" fill="#4a2e1c" />
      </g>
      <text x="386" y="204" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="800" fill="#4a2e1c">
        Булошка
      </text>
      <text x="386" y="222" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="10.5" fill="#7a6248">
        Кранцплатц, 12
      </text>
      <text x="556" y="360" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="10" fill="#a08a6c" letterSpacing="2">
        ФРАНКФУРТ
      </text>
    </svg>
  )
}

export default function Contact() {
  const today = new Date().getDay()
  const [form, setForm] = useState({ name: '', contact: '', message: '' })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (window.location.hash === '#faq') {
      const el = document.getElementById('faq')
      if (el) window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
    }
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (form.name.trim().length < 2) return setError('Напишите, как к вам обращаться.')
    if (form.contact.trim().length < 5) return setError('Оставьте телефон или email — мы ответим.')
    if (form.message.trim().length < 10) return setError('Опишите вопрос чуть подробнее (10+ символов).')
    setError('')
    setSent(true)
  }

  return (
    <div>
      <header className="page-intro">
        <div className="page-intro__bg" aria-hidden="true" />
        <div className="page page-intro__inner">
          <nav className="crumbs" aria-label="Хлебные крошки">
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Контакты</span>
          </nav>
          <span className="eyebrow">Найти нас просто</span>
          <h1>
            Тёплое — <em>рядом</em>
          </h1>
          <p className="lead">
            Маленькая пекарня с большим окном на тихой площади. Если заблудитесь — идите на запах свежего хлеба, он
            разносится на весь квартал.
          </p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="page contact-grid">
          <Reveal className="contact-card">
            <span className="eyebrow">Пекарня</span>
            <h2 style={{ fontSize: 26, margin: '10px 0 18px' }}>Мы ждём вас каждый день</h2>
            <ul className="contact-list">
              <li>
                <Icon name="pin" size={19} />
                <div>
                  <strong>Адрес</strong>
                  <span>Кранцплатц, 12 · 60311 Франкфурт-на-Майне</span>
                  <br />
                  <a href="https://maps.google.com/?q=Kranzplatz+Frankfurt" target="_blank" rel="noreferrer noopener" style={{ color: 'var(--caramel-600)', fontWeight: 600 }}>
                    Построить маршрут →
                  </a>
                </div>
              </li>
              <li>
                <Icon name="phone" size={19} />
                <div>
                  <strong>Телефон</strong>
                  <a href="tel:+496912345678">+49 69 1234 56 78</a>
                  <br />
                  <a href="tel:+4917012345 67">+49 170 123 45 67 (WhatsApp)</a>
                </div>
              </li>
              <li>
                <Icon name="sparkle" size={19} />
                <div>
                  <strong>Почта</strong>
                  <a href="mailto:hello@buloshka.eu">hello@buloshka.eu</a>
                </div>
              </li>
              <li>
                <Icon name="walk" size={19} />
                <div>
                  <strong>Как добраться</strong>
                  <span>
                    U-Bahn Römer, 4 минуты пешком. Парковка во дворе за углом (3 €/час, первый час бесплатно для гостей).
                  </span>
                </div>
              </li>
              <li>
                <Icon name="clock" size={19} />
                <div>
                  <strong>График работы</strong>
                  <div className="hours-table">
                    {HOURS.map((h) => (
                      <div key={h.day} className={h.idx === today ? 'is-today' : ''}>
                        <span>{h.day}</span>
                        <span>{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            </ul>
          </Reveal>

          <div className="contact-right">
            <Reveal className="map-card">
              <MapIllustration />
              <div className="map-card__tag">
                <Icon name="pin" size={20} />
                <div>
                  <strong>Булошка · Кранцплатц, 12</strong>
                  <span>Открыто до 20:00 · 4 мин от Römer</span>
                </div>
              </div>
            </Reveal>

            <Reveal className="contact-card contact-form" delay={100}>
              <h2 style={{ fontSize: 22, marginBottom: 6 }}>Напишите нам</h2>
              <p style={{ fontSize: 13.5, color: 'var(--ink-soft)', marginBottom: 16 }}>
                Вопрос по заказу, торт на праздник или мастер-класс — ответим в течение дня.
              </p>
              {sent ? (
                <div className="contact-form__done">
                  <span className="confirm__check" style={{ width: 62, height: 62 }} aria-hidden="true">
                    <Icon name="check" size={28} />
                  </span>
                  <h3>Спасибо, {form.name.split(' ')[0]}!</h3>
                  <p>Мы получили сообщение и ответим на {form.contact}. (Демонстрационная форма — письмо не отправляется.)</p>
                  <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setSent(false); setForm({ name: '', contact: '', message: '' }) }}>
                    Написать ещё
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="field">
                    <label htmlFor="c-name">Имя</label>
                    <input id="c-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Как к вам обращаться" />
                  </div>
                  <div className="field">
                    <label htmlFor="c-contact">Телефон или email</label>
                    <input id="c-contact" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} placeholder="+49 … или @mail.com" />
                  </div>
                  <div className="field">
                    <label htmlFor="c-msg">Сообщение</label>
                    <textarea id="c-msg" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Расскажите, чем помочь" />
                  </div>
                  {error && <div className="form-error" role="alert"><Icon name="close" size={15} /> {error}</div>}
                  <button type="submit" className="btn" style={{ marginTop: 14, width: '100%' }}>
                    Отправить сообщение <Icon name="arrow" size={17} />
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="faq" style={{ paddingTop: 0 }}>
        <div className="page faq-layout">
          <Reveal className="faq-layout__side">
            <span className="eyebrow">Вопросы</span>
            <h2>
              Часто <em>спрашивают</em>
            </h2>
            <p className="lead">
              Собрали главное — про доставку, хранение и заказы. Если ответа нет, позвоните: мы правда берём трубку.
            </p>
            <div className="faq-layout__note">
              <span className="hand">не нашли ответ?</span>
              <a href="tel:+496912345678" className="btn btn--ghost btn--sm">
                <Icon name="phone" size={15} /> Позвонить
              </a>
            </div>
          </Reveal>
          <Reveal className="faq-layout__list">
            <Accordion items={FAQS} />
          </Reveal>
        </div>
      </section>
    </div>
  )
}
