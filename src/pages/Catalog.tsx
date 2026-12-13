import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CATEGORIES, PRODUCTS, type CategoryId, type SortKey } from '../data/products'
import ProductCard from '../components/ProductCard'
import { Icon, Reveal } from '../components/ui'

const SORTS: { id: SortKey; label: string }[] = [
  { id: 'popular', label: 'Популярные' },
  { id: 'price-asc', label: 'Сначала дешевле' },
  { id: 'price-desc', label: 'Сначала дороже' },
  { id: 'name', label: 'По названию' },
]

const POPULARITY = ['cinnamon-bun', 'butter-croissant', 'sourdough', 'apple-pie', 'chocolate-tart', 'cappuccino', 'almond-croissant', 'poppy-bun']

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  const initialCat = (params.get('cat') as CategoryId | null) ?? 'all'
  const [cat, setCat] = useState<CategoryId | 'all'>(initialCat)
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [sort, setSort] = useState<SortKey>('popular')
  const [onlyBadge, setOnlyBadge] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    setCat((params.get('cat') as CategoryId | null) ?? 'all')
  }, [params])

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = PRODUCTS.filter((p) => {
      const inCat = cat === 'all' || p.category === cat
      const matches =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.short.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      const badgeOk = !onlyBadge || p.badge === onlyBadge
      return inCat && matches && badgeOk
    })
    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price)
        break
      case 'name':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'ru'))
        break
      default:
        list = [...list].sort((a, b) => {
          const ai = POPULARITY.indexOf(a.id)
          const bi = POPULARITY.indexOf(b.id)
          return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
        })
    }
    return list
  }, [cat, query, sort, onlyBadge])

  const pickCat = (id: CategoryId | 'all') => {
    setCat(id)
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('cat')
    else next.set('cat', id)
    setParams(next, { replace: true })
  }

  const activeCategory = CATEGORIES.find((c) => c.id === cat)

  return (
    <div className="catalog">
      <header className="page-intro">
        <div className="page-intro__bg" aria-hidden="true" />
        <div className="page page-intro__inner">
          <nav className="crumbs" aria-label="Хлебные крошки">
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Каталог</span>
          </nav>
          <span className="eyebrow">Свежее сегодня</span>
          <h1>{activeCategory ? activeCategory.title : 'Весь ассортимент'}</h1>
          <p className="lead">
            {activeCategory
              ? activeCategory.blurb + '. Нажмите «В корзину» — и продукт сам полетит в неё, помахав вам ручкой.'
              : '23 позиции, которые мы печём сами. Каждый продукт можно заказать на самовывоз или с доставкой по городу.'}
          </p>
        </div>
      </header>

      <div className="page catalog__layout">
        <aside className="catalog__side" aria-label="Фильтры">
          <div className="catalog__search">
            <Icon name="search" size={18} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Найти булочку…"
              aria-label="Поиск по каталогу"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Очистить поиск">
                <Icon name="close" size={15} />
              </button>
            )}
          </div>

          <div className="catalog__group">
            <h2 className="catalog__group-title">Категории</h2>
            <ul className="catalog__cats">
              <li>
                <button type="button" className={cat === 'all' ? 'is-active' : ''} onClick={() => pickCat('all')}>
                  <span>Всё меню</span>
                  <em>{PRODUCTS.length}</em>
                </button>
              </li>
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <button type="button" className={cat === c.id ? 'is-active' : ''} onClick={() => pickCat(c.id)}>
                    <span className="catalog__cat-icon">
                      <Icon name={c.icon as never} size={17} />
                    </span>
                    <span>{c.title}</span>
                    <em>{PRODUCTS.filter((p) => p.category === c.id).length}</em>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="catalog__group">
            <h2 className="catalog__group-title">Подборки</h2>
            <div className="catalog__chips">
              {['Хит', 'Новинка', 'Веган', 'С закваской'].map((b) => (
                <button
                  key={b}
                  type="button"
                  className={`chip ${onlyBadge === b ? 'is-active' : ''}`}
                  onClick={() => setOnlyBadge(onlyBadge === b ? null : b)}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div className="catalog__hint">
            <span className="hand">совет пекаря</span>
            <p>Хлеб на закваске лучше брать целой буханкой — так он дольше остаётся свежим.</p>
          </div>
        </aside>

        <div className="catalog__main">
          <div className="catalog__toolbar">
            <div className="catalog__found">
              {items.length ? (
                <>
                  Найдено <strong>{items.length}</strong> {items.length === 1 ? 'позиция' : 'позиций'}
                </>
              ) : (
                'Ничего не нашли'
              )}
              {(query || onlyBadge || cat !== 'all') && (
                <button
                  type="button"
                  className="catalog__reset"
                  onClick={() => {
                    setQuery('')
                    setOnlyBadge(null)
                    pickCat('all')
                  }}
                >
                  <Icon name="close" size={12} /> сбросить
                </button>
              )}
            </div>
            <div className="catalog__sort">
              <label htmlFor="sort">Сортировать</label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                {SORTS.map((s) => (
                  <option value={s.id} key={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="catalog__mobile-cats" role="tablist" aria-label="Категории">
            <button type="button" className={cat === 'all' ? 'is-active' : ''} onClick={() => pickCat('all')}>
              Всё
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={cat === c.id ? 'is-active' : ''}
                onClick={() => pickCat(c.id)}
              >
                {c.short}
              </button>
            ))}
          </div>

          <div className="pgrid catalog__grid" ref={listRef} key={`${cat}-${sort}-${onlyBadge}`}>
            {items.map((p, i) => (
              <Reveal as="div" key={p.id} delay={Math.min(i, 6) * 45}>
                <ProductCard product={p} index={i} />
              </Reveal>
            ))}
          </div>

          {items.length === 0 && (
            <div className="empty-state">
              <div className="empty-state__art" aria-hidden="true">
                <Icon name="search" size={34} />
              </div>
              <h2>Такой булочки пока нет</h2>
              <p>
                {query
                  ? `По запросу «${query}» ничего не нашлось. Попробуйте «круассан» или «хлеб».`
                  : 'Попробуйте снять фильтры — в меню точно есть что-то вкусное.'}
              </p>
              <button
                type="button"
                className="btn btn--caramel"
                onClick={() => {
                  setQuery('')
                  setOnlyBadge(null)
                  pickCat('all')
                }}
              >
                Показать всё меню
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
