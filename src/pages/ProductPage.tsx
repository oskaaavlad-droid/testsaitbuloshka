import { useCallback, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Icon, Photo, Reveal, Stars } from '../components/ui'
import { PRODUCTS, productById } from '../data/products'
import { price } from '../lib/format'
import { useCart } from '../lib/cart'
import { launchFlight } from '../components/FlightLayer'
import ProductCard from '../components/ProductCard'
import NotFound from './NotFound'
import { img } from '../lib/asset'

export default function ProductPage() {
  const { id } = useParams()
  const product = id ? productById(id) : undefined
  const { add, qtyOf } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const mediaRef = useRef<HTMLDivElement | null>(null)
  const t = useRef<number | undefined>(undefined)

  const handleAdd = useCallback(() => {
    if (!product) return
    const thumb = mediaRef.current?.querySelector('img')
    const rect = thumb?.getBoundingClientRect()
    if (rect) {
      launchFlight({
        image: img(product.image, 480),
        tone: product.tone,
        variant: product.variant,
        from: { x: rect.left + rect.width * 0.3, y: rect.top + rect.height * 0.3, w: rect.width * 0.4, h: rect.height * 0.4 },
      })
    }
    add(product.id, qty)
    setAdded(true)
    window.clearTimeout(t.current)
    t.current = window.setTimeout(() => setAdded(false), 1400)
  }, [add, product, qty])

  if (!product) return <NotFound />

  const pairs = PRODUCTS.filter((p) => p.id !== product.id && (p.category === product.category || p.badge === 'Хит')).slice(0, 3)
  const inCart = qtyOf(product.id)

  return (
    <div className="product">
      <div className="page">
        <nav className="crumbs" aria-label="Хлебные крошки">
          <Link to="/">Главная</Link>
          <span>/</span>
          <Link to="/catalog">Каталог</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="product__layout" style={{ marginTop: 18 }}>
          <div className="product__gallery">
            <div className="product__main" ref={mediaRef}>
              <Photo
                name={product.image}
                alt={product.name}
                sizes="(max-width: 940px) 92vw, 46vw"
                widths={[480, 720, 1080]}
                eager
                ratio="4 / 5"
              />
              {product.badge && (
                <span className={`pcard__badge pcard__badge--${product.badge === 'Новинка' ? 'new' : product.badge === 'Веган' ? 'veg' : 'hot'}`}>
                  {product.badge}
                </span>
              )}
            </div>
            <div className="product__stamp" aria-hidden="true">
              <div>
                выпекаем
                <strong>утром</strong>
                вручную
              </div>
            </div>

            <div className="product__facts">
              <div className="product__fact">
                <span>Вес</span>
                <strong>{product.weight}</strong>
              </div>
              <div className="product__fact">
                <span>Хранится</span>
                <strong>{product.fresh ? 'в день покупки' : product.category === 'bread' ? '3–4 дня' : '2 дня'}</strong>
              </div>
              <div className="product__fact">
                <span>Аллергены</span>
                <strong style={{ fontSize: 13 }}>{product.allergens}</strong>
              </div>
            </div>
          </div>

          <div className="product__info">
            <div className="product__badges">
              <Link to={`/catalog?cat=${product.category}`} className="pcard__badge" style={{ position: 'static' }}>
                {product.category === 'buns'
                  ? 'Булочки'
                  : product.category === 'croissants'
                    ? 'Круассаны'
                    : product.category === 'pies'
                      ? 'Пироги'
                      : product.category === 'bread'
                        ? 'Хлеб'
                        : product.category === 'cakes'
                          ? 'Десерты'
                          : 'Напитки'}
              </Link>
              {product.fresh && (
                <span className="pcard__badge pcard__badge--new" style={{ position: 'static' }}>
                  Только самовывоз
                </span>
              )}
            </div>

            <h1 className="product__name">{product.name}</h1>
            <p className="product__short">{product.short}</p>
            <p className="product__desc">{product.description}</p>

            <div className="product__rating">
              <Stars rating={5} size={14} />
              <span>4.9 · 186 оценок · 98% рекомендуют</span>
            </div>

            <div className="product__allergens">
              <span>{product.weight}</span>
              <span>Состав: без консервантов</span>
              <span>Аллергены: {product.allergens}</span>
            </div>

            <div className="product__buy">
              <div className="product__price-row">
                <div className="product__price">
                  {price(product.price)}
                  <small>/ шт</small>
                </div>
                <span className="product__deliver">
                  <Icon name="clock" size={14} /> сегодня после 13:00
                </span>
              </div>

              <div className="product__buy-row">
                <div className="stepper" role="group" aria-label="Количество">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Меньше" disabled={qty <= 1}>
                    <Icon name="minus" size={16} />
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Больше" disabled={qty >= 20}>
                    <Icon name="plus" size={16} />
                  </button>
                </div>
                <button type="button" className={`btn btn--lg ${added ? 'btn--caramel' : ''}`} onClick={handleAdd}>
                  {added ? (
                    <>
                      Добавлено! <Icon name="check" size={18} />
                    </>
                  ) : (
                    <>
                      В корзину · {price(product.price * qty)} <Icon name="bag" size={18} />
                    </>
                  )}
                </button>
              </div>

              {inCart > 0 && (
                <p style={{ marginTop: 10, fontSize: 12.5, color: 'var(--sage)', fontWeight: 700 }}>
                  <Icon name="check" size={13} /> Уже {inCart} шт. в корзине
                </p>
              )}

              <ul className="product__perks">
                <li>
                  <Icon name="walk" size={16} /> Самовывоз бесплатно — заберёте на полке у кассы
                </li>
                <li>
                  <Icon name="truck" size={16} /> Доставка 40–70 минут, бесплатно от 2 500 ₽
                </li>
                <li>
                  <Icon name="sparkle" size={16} /> Упакуем в крафтовую коробку с лентой
                </li>
              </ul>
            </div>
          </div>
        </div>

        <section className="product__pairs">
          <Reveal>
            <h2>Хорошо сочетается</h2>
          </Reveal>
          <div className="pgrid">
            {pairs.map((p, i) => (
              <Reveal as="div" key={p.id} delay={i * 60}>
                <ProductCard product={p} index={i} />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
