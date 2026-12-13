import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Icon, Photo, Reveal, Stars } from '../components/ui'
import ProductCard from '../components/ProductCard'
import { Mascot } from '../components/Mascot'
import { CATEGORIES, INGREDIENTS, PRODUCTS, REVIEWS } from '../data/products'
import { img } from '../lib/asset'

gsap.registerPlugin(ScrollTrigger)

function Hero() {
  const root = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set('[data-hero]', { opacity: 1, y: 0, clearProps: 'transform' })
        return
      }
      const tl = gsap.timeline({ delay: 0.05, defaults: { ease: 'power3.out' } })
      tl.from('[data-hero="eyebrow"]', { opacity: 0, y: 16, duration: 0.45 })
        .from('[data-hero="line"] > span', { yPercent: 118, opacity: 0, duration: 0.7, stagger: 0.07, ease: 'power4.out' }, '-=0.22')
        .from('[data-hero="lead"]', { opacity: 0, y: 16, duration: 0.5 }, '-=0.42')
        .from('[data-hero="cta"] > *', { opacity: 0, y: 14, duration: 0.45, stagger: 0.06 }, '-=0.34')
        .from('[data-hero="stats"] > *', { opacity: 0, y: 12, duration: 0.4, stagger: 0.06 }, '-=0.32')
        .from('[data-hero="photo"]', { opacity: 0, scale: 1.06, duration: 0.9, ease: 'power2.out' }, 0.1)
        .from('[data-hero="chip"]', { opacity: 0, scale: 0.8, y: 12, duration: 0.5, stagger: 0.07, ease: 'back.out(2)' }, '-=0.6')

      // gentle parallax on the hero collage
      gsap.to('[data-parallax="slow"]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
      })
      gsap.to('[data-parallax="fast"]', {
        yPercent: -16,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.4 },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" ref={root}>
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__glow" />
        <span className="hero__grain" />
      </div>

      <div className="hero__inner page">
        <div className="hero__copy">
          <span className="eyebrow" data-hero="eyebrow">
            Семейная пекарня · с 1987 года
          </span>

          <h1 className="hero__title">
            <span data-hero="line" className="hero__line">
              <span>Тёплый хлеб,</span>
            </span>
            <span data-hero="line" className="hero__line">
              <span>
                <em>испечённый</em> для вас
              </span>
            </span>
            <span data-hero="line" className="hero__line">
              <span>ещё до рассвета</span>
            </span>
          </h1>

          <p className="hero__lead" data-hero="lead">
            Три поколения нашей семьи замешивают тесто в 4 утра, чтобы у вас на столе был настоящий вкус детства.
            Никаких консервантов — только мука, масло, закваска и немного волшебства.
          </p>

          <div className="hero__cta" data-hero="cta">
            <Link to="/catalog" className="btn btn--lg">
              Выбрать выпечку <Icon name="arrow" size={19} />
            </Link>
            <Link to="/story" className="btn btn--ghost btn--lg">
              Наша история
            </Link>
          </div>

          <dl className="hero__stats" data-hero="stats">
            <div>
              <dt>с 1987</dt>
              <dd>семейный рецепт</dd>
            </div>
            <div>
              <dt>6:00</dt>
              <dd>первая партия</dd>
            </div>
            <div>
              <dt>4.9</dt>
              <dd>
                <Stars rating={5} size={11} /> 1 200+ отзывов
              </dd>
            </div>
          </dl>
        </div>

        <div className="hero__visual">
          <div className="hero__photo-wrap" data-hero="photo">
            <div className="hero__photo" data-parallax="slow">
              <Photo name="hero-bakery" alt="Свежие круассаны на деревянном столе в утреннем свете" sizes="(max-width: 900px) 92vw, 46vw" widths={[960, 1440, 1920]} eager ratio="4 / 5" />
            </div>
            <div className="hero__badge" data-hero="chip">
              <span className="hero__badge-num">82</span>
              <span className="hero__badge-label">
                слоя
                <br />в круассане
              </span>
            </div>
            <div className="hero__note" data-hero="chip" data-parallax="fast">
              <span className="hand">свежая партия в 6:00</span>
            </div>
          </div>

          <div className="hero__float hero__float--croissant" data-hero="chip" aria-hidden="true">
            <Photo name="croissant-butter" alt="" sizes="140px" widths={[480]} ratio="1 / 1" />
          </div>
          <div className="hero__float hero__float--bun" data-hero="chip" aria-hidden="true">
            <Photo name="bun-cinnamon" alt="" sizes="120px" widths={[480]} ratio="1 / 1" />
          </div>
          <div className="hero__float hero__float--pie" data-hero="chip" aria-hidden="true">
            <Photo name="pie-berry" alt="" sizes="120px" widths={[480]} ratio="1 / 1" />
          </div>

          <svg className="hero__spark" viewBox="0 0 60 60" aria-hidden="true">
            <path d="M30 4l4 18 18 4-18 4-4 18-4-18-18-4 18-4z" fill="#D9A86C" opacity=".8" />
          </svg>
        </div>
      </div>

      <div className="hero__strip" aria-hidden="true">
        <div className="hero__strip-track">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i}>
              хлеб на закваске <i>·</i> круассаны 72 часа <i>·</i> пироги с ягодами <i>·</i> торты на заказ <i>·</i>
              кофе на зерне <i>·</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function CategoryTiles() {
  return (
    <section className="section section--cats">
      <div className="page">
        <Reveal className="section-head">
          <span className="eyebrow">Что у нас есть</span>
          <h2>
            Шесть полок <em>вкусного</em>
          </h2>
          <p className="lead">
            От хрустящих круассанов до плотного хлеба на закваске. Каждое утро витрина собирается заново — и почти
            всегда пустеет к вечеру.
          </p>
        </Reveal>

        <div className="cats">
          {CATEGORIES.map((cat, i) => {
            const sample = PRODUCTS.find((p) => p.category === cat.id)!
            return (
              <Reveal key={cat.id} as="article" className="cat" delay={i * 60}>
                <Link to={`/catalog?cat=${cat.id}`} className="cat__inner">
                  <span className="cat__img">
                    <Photo name={sample.image} alt={cat.title} sizes="(max-width: 760px) 46vw, 200px" widths={[480, 720]} ratio="1 / 1" />
                  </span>
                  <span className="cat__icon">
                    <Icon name={cat.icon as never} size={18} />
                  </span>
                  <span className="cat__text">
                    <span className="cat__title">{cat.title}</span>
                    <span className="cat__blurb">{cat.blurb}</span>
                  </span>
                  <span className="cat__go">
                    <Icon name="arrow" size={16} />
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Bestsellers() {
  const picks = ['cinnamon-bun', 'butter-croissant', 'sourdough', 'apple-pie', 'chocolate-tart', 'cappuccino']
  const items = picks.map((id) => PRODUCTS.find((p) => p.id === id)!).filter(Boolean)
  return (
    <section className="section bestsellers">
      <div className="page">
        <Reveal className="section-head section-head--row">
          <div>
            <span className="eyebrow">Любимцы гостей</span>
            <h2>
              То, что разбирают <em>первым</em>
            </h2>
          </div>
          <Link to="/catalog" className="btn btn--ghost">
            Весь каталог <Icon name="arrow" size={17} />
          </Link>
        </Reveal>

        <div className="pgrid">
          {items.map((p, i) => (
            <Reveal key={p.id} as="div" delay={i * 45}>
              <ProductCard product={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function LivingFeature() {
  return (
    <section className="section living">
      <div className="page living__inner">
        <Reveal className="living__copy">
          <span className="eyebrow">Живые продукты</span>
          <h2>
            Нажмите «В корзину» — <br />
            и булочка <em>помашет</em> вам ручкой
          </h2>
          <p className="lead">
            У каждого нашего продукта есть характер. Круассан машет, пончик крутится, пирожок подпрыгивает. Попробуйте
            добавить пару штук — это самая приятная часть покупки.
          </p>
          <ul className="living__list">
            <li>
              <span className="living__bullet">
                <Icon name="check" size={13} />
              </span>
              Персонажи летят по дуге прямо в корзину
            </li>
            <li>
              <span className="living__bullet">
                <Icon name="check" size={13} />
              </span>
              Работает на телефоне, планшете и ноутбуке
            </li>
            <li>
              <span className="living__bullet">
                <Icon name="check" size={13} />
              </span>
              Корзина сохраняется, даже если закрыть страницу
            </li>
          </ul>
          <Link to="/catalog" className="btn btn--caramel">
            Попробовать <Icon name="sparkle" size={17} />
          </Link>
        </Reveal>

        <div className="living__demo" aria-hidden="true">
          <div className="living__card living__card--back">
            <Photo name="croissant-almond" alt="" sizes="200px" widths={[480]} ratio="1 / 1" />
          </div>
          <div className="living__card living__card--mid">
            <Photo name="bun-poppy" alt="" sizes="200px" widths={[480]} ratio="1 / 1" />
          </div>
          <div className="living__hero">
            <div className="living__card living__card--front">
              <Photo name="bun-cinnamon" alt="" sizes="260px" widths={[480, 720]} ratio="1 / 1" />
            </div>
            <span className="living__arms" aria-hidden="true">
              <Mascot src={img('bun-cinnamon', 480)} tone="caramel" size={260} limbs="arms" variant="wave" />
            </span>
          </div>
          <div className="living__basket">
            <Icon name="bag" size={26} />
            <span>3</span>
          </div>
          <span className="living__trail" />
          <span className="living__spark living__spark--1">✦</span>
          <span className="living__spark living__spark--2">✧</span>
        </div>
      </div>
    </section>
  )
}

function StoryTeaser() {
  return (
    <section className="section story-teaser">
      <div className="page story-teaser__inner">
        <div className="story-teaser__collage">
          <Reveal className="story-teaser__photo story-teaser__photo--main">
            <Photo name="bakers-hands" alt="Руки пекаря раскатывают слоёное тесто" sizes="(max-width: 900px) 90vw, 40vw" widths={[960, 1440]} ratio="4 / 5" />
          </Reveal>
          <Reveal className="story-teaser__photo story-teaser__photo--small" delay={120}>
            <Photo name="kneading-dough" alt="Замес теста на столе с мукой" sizes="(max-width: 900px) 40vw, 200px" widths={[480]} ratio="1 / 1" />
          </Reveal>
          <Reveal className="story-teaser__quote" delay={220}>
            <span className="story-teaser__quote-frame" aria-hidden="true" />
            <span className="hand">«Хлеб не терпит спешки»</span>
            <span className="story-teaser__quote-author">— бабушка Зоя</span>
          </Reveal>
        </div>

        <Reveal className="story-teaser__copy">
          <span className="eyebrow">Наша история</span>
          <h2>
            Всё началось с одной <em>маленькой</em> печи
          </h2>
          <p className="lead">
            В 1987 году бабушка Зоя пекла маковые плетёнки на кухне и продавала их соседям по утрам. Тетрадь с
            рецептами до сих пор лежит у нас за кассой — мы бережём её как семейную реликвию.
          </p>
          <div className="story-teaser__facts">
            <div>
              <strong>15+</strong>
              <span>лет живой закваске</span>
            </div>
            <div>
              <strong>3</strong>
              <span>поколения пекарей</span>
            </div>
            <div>
              <strong>4:00</strong>
              <span>начинаем каждый день</span>
            </div>
          </div>
          <Link to="/story" className="btn btn--ghost">
            Читать историю <Icon name="arrow" size={17} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function Ingredients() {
  return (
    <section className="section ingredients">
      <div className="page">
        <Reveal className="section-head">
          <span className="eyebrow">Наши ингредиенты</span>
          <h2>
            Всё лучшее — <em>простое</em>
          </h2>
          <p className="lead">
            Мы не используем улучшители и разрыхлители. Если продукт можно сделать из пяти ингредиентов, мы сделаем его
            из пяти — но лучших.
          </p>
        </Reveal>

        <div className="ingredients__grid">
          {INGREDIENTS.map((ing, i) => (
            <Reveal key={ing.title} className="ing" delay={i * 50}>
              <span className="ing__icon">
                <Icon name={ing.icon as never} size={24} />
              </span>
              <h3>{ing.title}</h3>
              <p>{ing.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="ingredients__banner">
          <Photo name="ingredients-flour" alt="Мука, яйца и масло на деревянном столе" sizes="(max-width: 900px) 92vw, 56vw" widths={[960, 1440]} ratio="16 / 6" />
          <div className="ingredients__banner-copy">
            <span className="hand">Наша формула</span>
            <strong>мука + масло + время + руки = хлеб</strong>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ReviewsTeaser() {
  return (
    <section className="section reviews">
      <div className="page">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">Отзывы гостей</span>
          <h2>
            Нас <em>любят</em> — а мы любим вас
          </h2>
          <div className="reviews__rating">
            <Stars rating={5} size={19} /> <strong>4.9</strong> <span>из 5 · 1 247 отзывов</span>
          </div>
        </Reveal>

        <div className="reviews__grid">
          {REVIEWS.slice(0, 4).map((r, i) => (
            <Reveal key={r.id} className="review" delay={i * 60}>
              <div className="review__head">
                <span className="review__avatar">{r.initials}</span>
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.city} · {r.date}</span>
                </div>
                <Stars rating={r.rating} size={13} />
              </div>
              <p>«{r.text}»</p>
              <span className="review__product">{r.product}</span>
            </Reveal>
          ))}
        </div>

        <Reveal className="reviews__more">
          <Link to="/reviews" className="btn btn--ghost">
            Все отзывы <Icon name="arrow" size={17} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function Subscribe() {
  const [sent, setSent] = useState(false)
  return (
    <section className="section subscribe">
      <div className="page">
        <Reveal className="subscribe__card">
          <div className="subscribe__copy">
            <span className="eyebrow eyebrow--light">Письма из пекарни</span>
            <h2>
              Что <em>испечём</em> в выходные?
            </h2>
            <p>Раз в неделю рассказываем о новинках, мастер-классах и дарим скидку на первый заказ.</p>
          </div>
          <form
            className="subscribe__form"
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
          >
            <label htmlFor="sub-email" className="sr-only">
              Email
            </label>
            <input id="sub-email" type="email" required placeholder="ваш@email.com" aria-label="Email для подписки" />
            <button type="submit" className="btn btn--caramel" disabled={sent}>
              {sent ? 'Готово' : 'Подписаться'}
            </button>
            {sent && (
              <span className="subscribe__ok">
                <Icon name="check" size={15} /> Спасибо! Это демонстрационная подписка.
              </span>
            )}
            {!sent && <p className="subscribe__hint">Демонстрационная форма — данные не отправляются на сервер.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Finale() {
  return (
    <section className="finale">
      <div className="page finale__inner">
        <Reveal className="finale__copy">
          <span className="hand">до встречи в «Булошке»</span>
          <h2>
            Приходите <em>за тёплым</em>
          </h2>
          <p>Кранцплатц, 12 · Франкфурт · каждый день с 7:00</p>
          <div className="finale__cta">
            <Link to="/catalog" className="btn btn--lg">
              Выбрать выпечку <Icon name="arrow" size={19} />
            </Link>
            <Link to="/contact" className="btn btn--ghost btn--lg">
              Как добраться
            </Link>
          </div>
        </Reveal>
        <ul className="finale__promises">
          <li>
            <Icon name="clock" size={19} />
            <span>
              <strong>Свежее каждое утро</strong>
              Первая партия в 6:00, вторая — в 13:00
            </span>
          </li>
          <li>
            <Icon name="truck" size={19} />
            <span>
              <strong>Доставка по городу</strong>
              Бесплатно от 2 500 ₽, 40–70 минут
            </span>
          </li>
          <li>
            <Icon name="walk" size={19} />
            <span>
              <strong>Самовывоз без очереди</strong>
              Заказ будет ждать на полке у кассы
            </span>
          </li>
        </ul>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryTiles />
      <Bestsellers />
      <LivingFeature />
      <StoryTeaser />
      <Ingredients />
      <ReviewsTeaser />
      <Subscribe />
      <Finale />
    </>
  )
}
