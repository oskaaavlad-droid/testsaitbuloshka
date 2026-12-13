import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon, Reveal, Stars } from '../components/ui'
import { REVIEWS } from '../data/products'

const FILTERS = ['Все', 'Хлеб', 'Круассаны', 'Торты', 'Пироги', 'Напитки']

const EXTRA = [
  {
    id: 'x1',
    name: 'Светлана Б.',
    city: 'Франкфурт',
    rating: 5,
    text: 'Хожу сюда каждую субботу с дочкой на мастер-класс. Она теперь дома называет себя «пекарем номер один» и требует фартук. Спасибо за терпение и внимание к детям!',
    date: '24 сентября',
    product: 'Мастер-класс',
    initials: 'СБ',
  },
  {
    id: 'x2',
    name: 'Марк Хоффманн',
    city: 'Бад-Хомбург',
    rating: 5,
    text: 'Специально еду через город за их хлебом. Корка толстая, хрустит, мякиш не сухой. Единственный минус — его быстро съедают дома.',
    date: '15 сентября',
    product: 'Ржаной с семечками',
    initials: 'МХ',
  },
  {
    id: 'x3',
    name: 'Ольга Кузьмина',
    city: 'Франкфурт',
    rating: 5,
    text: 'Кардамоновая булочка — открытие сезона. Никогда раньше не думала, что мне понравится кардамон в тесте. Теперь беру по две.',
    date: '9 сентября',
    product: 'Кардамоновая булочка',
    initials: 'ОК',
  },
  {
    id: 'x4',
    name: 'Тимур А.',
    city: 'Висбаден',
    rating: 4,
    text: 'Киш лорен отличный, но в обед разобрали почти всё. Приходите до 12, иначе останетесь с хлебом (что тоже неплохо).',
    date: '1 сентября',
    product: 'Киш лорен',
    initials: 'ТА',
  },
]

const ALL = [...REVIEWS, ...EXTRA]

export default function Reviews() {
  const [filter, setFilter] = useState('Все')

  const list = useMemo(() => {
    if (filter === 'Все') return ALL
    return ALL.filter((r) => r.product.toLowerCase().includes(filter.toLowerCase()))
  }, [filter])

  return (
    <div>
      <header className="page-intro">
        <div className="page-intro__bg" aria-hidden="true" />
        <div className="page page-intro__inner">
          <nav className="crumbs" aria-label="Хлебные крошки">
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Отзывы</span>
          </nav>
          <span className="eyebrow">Что о нас говорят</span>
          <h1>
            1 247 отзывов и <em>ни одного</em> равнодушного
          </h1>
          <p className="lead">
            Мы читаем каждый отзыв — и по хорошим, и по не очень. Если что-то было не так, напишите нам: пекарня
            маленькая, и мы правда можем всё исправить.
          </p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="page">
          <Reveal className="reviews-stats">
            <div className="reviews-stats__big">
              <strong>4.9</strong>
              <Stars rating={5} size={18} />
              <span>средняя оценка</span>
            </div>
            <div className="reviews-stats__bars">
              {[
                { label: 'Очень вкусно, вернусь ещё', value: 96 },
                { label: 'Свежее, приятный персонал', value: 92 },
                { label: 'Уютно внутри', value: 88 },
                { label: 'Доставка вовремя', value: 84 },
              ].map((bar, i) => (
                <div key={bar.label} className="reviews-stats__bar">
                  <span>{bar.label}</span>
                  <div>
                    <i style={{ width: `${bar.value}%`, transitionDelay: `${i * 90}ms` }} />
                  </div>
                  <em>{bar.value}%</em>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="reviews-filter" role="tablist" aria-label="Фильтр отзывов">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                className={filter === f ? 'is-active' : ''}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="reviews-all">
            {list.map((r, i) => (
              <Reveal key={r.id} as="article" className="review review--big" delay={Math.min(i, 6) * 45}>
                <div className="review__head">
                  <span className="review__avatar">{r.initials}</span>
                  <div>
                    <strong>{r.name}</strong>
                    <span>
                      {r.city} · {r.date}
                    </span>
                  </div>
                  <Stars rating={r.rating} size={14} />
                </div>
                <p>«{r.text}»</p>
                <span className="review__product">{r.product}</span>
              </Reveal>
            ))}
          </div>

          <Reveal className="reviews-ask">
            <div className="reviews-ask__art" aria-hidden="true">
              <Icon name="sparkle" size={26} />
            </div>
            <div>
              <h2>Были у нас? Расскажите!</h2>
              <p>Оставьте отзыв в Google или Instagram — или просто скажите баристе. Нам важно всё.</p>
            </div>
            <Link to="/contact" className="btn">
              Написать нам <Icon name="arrow" size={17} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
