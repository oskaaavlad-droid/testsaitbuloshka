import { useCallback, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon, Photo } from './ui'
import { Mascot } from './Mascot'
import type { Product } from '../data/products'
import { price } from '../lib/format'
import { useCart } from '../lib/cart'
import { launchFlight } from './FlightLayer'
import { img } from '../lib/asset'

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { add, qtyOf } = useCart()
  const [qty, setQty] = useState(1)
  const [justAdded, setJustAdded] = useState(false)
  const [wiggling, setWiggling] = useState(false)
  const mediaRef = useRef<HTMLAnchorElement | null>(null)
  const btnRef = useRef<HTMLButtonElement | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const inCart = qtyOf(product.id)

  const handleAdd = useCallback(() => {
    const media = mediaRef.current
    const source = media?.querySelector('img') ?? media
    const rect = (source ?? btnRef.current)?.getBoundingClientRect()
    if (rect) {
      launchFlight({
        image: img(product.image, 480),
        tone: product.tone,
        variant: product.variant,
        from: { x: rect.left, y: rect.top, w: rect.width, h: rect.height },
      })
    }
    add(product.id, qty)
    setJustAdded(true)
    setWiggling(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setJustAdded(false)
      setWiggling(false)
    }, 1100)
    // reset to 1 so rapid re-clicks add one at a time, not a stale quantity
    setQty(1)
  }, [add, product, qty])

  return (
    <article
      className={`pcard ${wiggling ? 'is-wiggling' : ''}`}
      style={{ animationDelay: `${(index % 8) * 40}ms` }}
    >
      <Link to={`/product/${product.id}`} className="pcard__media" ref={mediaRef} aria-label={`Открыть ${product.name}`}>
        <Photo
          name={product.image}
          alt={product.name}
          sizes="(max-width: 620px) 88vw, (max-width: 1024px) 44vw, 30vw"
          widths={[480, 720, 1080]}
        />
        {product.badge && (
          <span className={`pcard__badge pcard__badge--${product.badge === 'Новинка' ? 'new' : product.badge === 'Веган' ? 'veg' : 'hot'}`}>
            {product.badge}
          </span>
        )}
        <span className="pcard__weight">{product.weight}</span>
        <span className="pcard__peek">
          Подробнее <Icon name="arrow" size={15} />
        </span>
        {/* the character peeks out on hover — same family as the flying products */}
        <span className="pcard__mascot" aria-hidden="true">
          <Mascot src={img(product.image, 480)} tone={product.tone} size={62} variant={product.variant} />
        </span>
      </Link>

      <div className="pcard__body">
        <div className="pcard__head">
          <h3 className="pcard__name">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <span className="pcard__price">{price(product.price)}</span>
        </div>
        <p className="pcard__short">{product.short}</p>

        <div className="pcard__actions">
          <div className="stepper" role="group" aria-label={`Количество: ${product.name}`}>
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Меньше" disabled={qty <= 1}>
              <Icon name="minus" size={14} />
            </button>
            <span aria-live="polite">{qty}</span>
            <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Больше" disabled={qty >= 20}>
              <Icon name="plus" size={14} />
            </button>
          </div>
          <button
            ref={btnRef}
            type="button"
            className={`pcard__add ${justAdded ? 'is-added' : ''}`}
            onClick={handleAdd}
            aria-label={`Добавить в корзину: ${product.name}`}
          >
            <span className="pcard__add-icon">{justAdded ? <Icon name="check" size={17} /> : <Icon name="plus" size={17} />}</span>
            <span className="pcard__add-label">{justAdded ? 'В корзине!' : 'В корзину'}</span>
          </button>
        </div>

        {inCart > 0 && (
          <span className="pcard__incart">
            <Icon name="check" size={13} /> уже {inCart} в корзине
          </span>
        )}
      </div>
    </article>
  )
}

export default ProductCard
