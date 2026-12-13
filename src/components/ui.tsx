import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import lqip from '../data/lqip.json'
import { img } from '../lib/asset'

const LQIP = lqip as Record<string, string>

/* ------------------------------------------------------------------ */
/*  Responsive picture with blur-up placeholder                        */
/* ------------------------------------------------------------------ */

export function Photo({
  name,
  alt,
  sizes = '100vw',
  widths = [480, 720, 1080],
  className = '',
  eager = false,
  ratio,
}: {
  name: string
  alt: string
  sizes?: string
  widths?: number[]
  className?: string
  eager?: boolean
  ratio?: string
}) {
  const [loaded, setLoaded] = useState(false)
  const srcSet = widths.map((w) => `${img(name, w)} ${w}w`).join(', ')
  const placeholder = LQIP[name]
  return (
    <span
      className={`photo ${loaded ? 'is-loaded' : ''} ${className}`}
      style={{ aspectRatio: ratio, backgroundImage: placeholder ? `url(data:image/webp;base64,${placeholder})` : undefined }}
    >
      <img
        src={img(name, widths[1] ?? widths[0])}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Scroll reveal — CSS-first, IntersectionObserver, honours motion     */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  y = 26,
  className = '',
  once = true,
}: {
  children: ReactNode
  as?: 'div' | 'section' | 'li' | 'article' | 'span' | 'header' | 'figure'
  delay?: number
  y?: number
  className?: string
  once?: boolean
}) {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.opacity = '1'
      el.style.transform = 'none'
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.style.transitionDelay = `${delay}ms`
            el.style.opacity = '1'
            el.style.transform = 'translate3d(0,0,0)'
            if (once) io.unobserve(el)
          } else if (!once) {
            el.style.opacity = '0'
            el.style.transform = `translate3d(0,${y}px,0)`
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    el.style.opacity = '0'
    el.style.transform = `translate3d(0,${y}px,0)`
    el.style.willChange = 'opacity, transform'
    el.style.transition = 'opacity .85s cubic-bezier(.22,1,.36,1), transform .85s cubic-bezier(.22,1,.36,1)'
    io.observe(el)
    return () => io.disconnect()
  }, [delay, y, once])

  return (
    // @ts-expect-error — dynamic tag with a shared ref type
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

/* ------------------------------------------------------------------ */
/*  Accordion (FAQ)                                                    */
/* ------------------------------------------------------------------ */

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const uid = useId()
  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div className={`accordion__row ${isOpen ? 'is-open' : ''}`} key={item.q}>
            <h3 className="accordion__heading">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${uid}-panel-${i}`}
                id={`${uid}-btn-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span className="accordion__icon" aria-hidden="true">
                  <i />
                  <i />
                </span>
              </button>
            </h3>
            <div
              className="accordion__panel"
              id={`${uid}-panel-${i}`}
              role="region"
              aria-labelledby={`${uid}-btn-${i}`}
              hidden={!isOpen}
            >
              <p>{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Stars                                                              */
/* ------------------------------------------------------------------ */

export function Stars({ rating = 5, size = 15 }: { rating?: number; size?: number }) {
  return (
    <span className="stars" style={{ fontSize: size }} aria-label={`Оценка ${rating} из 5`} role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" width={size} height={size} aria-hidden="true">
          <path
            d="M10 1.6l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.6 4.9 17.3l1-5.7-4.1-4 5.7-.8z"
            fill={i < rating ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={i < rating ? 0 : 1.2}
            opacity={i < rating ? 1 : 0.35}
          />
        </svg>
      ))}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Icons — hand drawn, consistent stroke language                      */
/* ------------------------------------------------------------------ */

type IconName =
  | 'bag'
  | 'search'
  | 'close'
  | 'plus'
  | 'minus'
  | 'check'
  | 'arrow'
  | 'trash'
  | 'pin'
  | 'phone'
  | 'clock'
  | 'star'
  | 'menu'
  | 'sparkle'
  | 'wheat'
  | 'butter'
  | 'jar'
  | 'egg'
  | 'cocoa'
  | 'berry'
  | 'bun'
  | 'croissant'
  | 'pie'
  | 'bread'
  | 'cake'
  | 'cup'
  | 'truck'
  | 'walk'

const PATHS: Record<IconName, ReactNode> = {
  bag: (
    <>
      <path d="M5.5 8h13l-1.2 11.2a2 2 0 0 1-2 1.8H8.7a2 2 0 0 1-2-1.8L5.5 8Z" />
      <path d="M9 8V6.4a3 3 0 1 1 6 0V8" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15.2 15.2 4 4" />
    </>
  ),
  close: <path d="M5 5l14 14M19 5 5 19" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  arrow: <path d="M4 12h15m-5.5-6 6 6-6 6" />,
  trash: (
    <>
      <path d="M4 7h16M9.5 7V4.8h5V7M6.5 7l1 12.2a1.6 1.6 0 0 0 1.6 1.5h5.8a1.6 1.6 0 0 0 1.6-1.5L17.5 7" />
      <path d="M10.5 11v6M13.5 11v6" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10.5c0 5.2-8 11.5-8 11.5S4 15.7 4 10.5a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10.3" r="2.8" />
    </>
  ),
  phone: <path d="M6.3 3.8 9 3l2 4.6-1.8 1.8a12 12 0 0 0 5.4 5.4l1.8-1.8L21 15l-.8 2.7a2 2 0 0 1-2.3 1.4C10.6 17.9 6.1 13.4 4.9 6.1a2 2 0 0 1 1.4-2.3Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5.4l3.4 2" />
    </>
  ),
  star: <path d="M12 3.4l2.7 5.5 6 .9-4.4 4.3 1 6-5.3-2.9-5.3 2.9 1-6L3.3 9.8l6-.9z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  sparkle: (
    <>
      <path d="M12 3.5 13.8 9l5.5 1.8L13.8 12.6 12 18.1l-1.8-5.5L4.7 10.8 10.2 9z" />
      <path d="M18.5 15.5 19.3 18l2.5.8-2.5.8-.8 2.4" />
    </>
  ),
  wheat: (
    <>
      <path d="M12 21V8" />
      <path d="M12 9c-2.4 0-4-1.7-4-4 2.4 0 4 1.7 4 4ZM12 9c2.4 0 4-1.7 4-4-2.4 0-4 1.7-4 4Z" />
      <path d="M12 14c-2.4 0-4-1.7-4-4 2.4 0 4 1.7 4 4ZM12 14c2.4 0 4-1.7 4-4-2.4 0-4 1.7-4 4Z" />
      <path d="M12 19c-2.4 0-4-1.7-4-4 2.4 0 4 1.7 4 4ZM12 19c2.4 0 4-1.7 4-4-2.4 0-4 1.7-4 4Z" />
    </>
  ),
  butter: (
    <>
      <path d="M4 9.5 12 5l8 4.5v6L12 20l-8-4.5v-6Z" />
      <path d="M4 9.5 12 14l8-4.5M12 14v6" />
    </>
  ),
  jar: (
    <>
      <path d="M7 8h10v10.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8Z" />
      <path d="M8 8V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V8" />
      <path d="M9.5 13c1.2-1.4 3.8-1.4 5 0" />
    </>
  ),
  egg: <path d="M12 3.5c3.6 0 6.5 5 6.5 9.2A6.5 6.5 0 0 1 5.5 12.7C5.5 8.5 8.4 3.5 12 3.5Z" />,
  cocoa: (
    <>
      <path d="M5 8h14l-1.4 10.4a2 2 0 0 1-2 1.6H8.4a2 2 0 0 1-2-1.6L5 8Z" />
      <path d="M8 8V6a4 4 0 0 1 8 0v2" />
      <path d="M9 12.5h6" />
    </>
  ),
  berry: (
    <>
      <circle cx="12" cy="14.5" r="5.5" />
      <path d="M12 9c-1-2-3-2.8-4.5-2.5C8.5 8 9.7 9.4 12 9Zm0 0c1-2 3-2.8 4.5-2.5C15.5 8 14.3 9.4 12 9Z" />
    </>
  ),
  bun: (
    <>
      <path d="M3.5 15.5c0-4.4 3.8-8 8.5-8s8.5 3.6 8.5 8c0 1.4-1 2.2-2.4 2.2H5.9c-1.4 0-2.4-.8-2.4-2.2Z" />
      <path d="M8 9.2c.6-1.4 2-2.3 4-2.3s3.4.9 4 2.3" />
    </>
  ),
  croissant: (
    <>
      <path d="M3.2 15.8c.4-4.6 3.6-8.3 8.8-8.3s8.4 3.7 8.8 8.3c-2 .8-3.4-.4-4.9-.4-1.1 0-2.4.9-3.9.9S9 15.4 8 15.4c-1.5 0-2.9 1.2-4.8.4Z" />
      <path d="M8.6 8.2c1 1.6 2 3.2 2 7M15.4 8.2c-1 1.6-2 3.2-2 7" />
    </>
  ),
  pie: (
    <>
      <path d="M3 14.5h18l-1.8 4.4a2 2 0 0 1-1.9 1.3H6.7a2 2 0 0 1-1.9-1.3L3 14.5Z" />
      <path d="M4.5 14.5c0-4.1 3.4-7.5 7.5-7.5s7.5 3.4 7.5 7.5" />
      <path d="M9 11.6c.6-1 1.6-1.4 3-1.4s2.4.4 3 1.4" />
    </>
  ),
  bread: (
    <>
      <path d="M4 12.4C4 8.9 7.3 6.5 12 6.5s8 2.4 8 5.9c0 1-.5 1.7-1.3 2.3v4.1a1.7 1.7 0 0 1-1.7 1.7H7a1.7 1.7 0 0 1-1.7-1.7v-4.1c-.8-.6-1.3-1.3-1.3-2.3Z" />
      <path d="M9 10.4c.6 1 .9 2.4.6 3.9M14.6 10.4c-.6 1-.9 2.4-.6 3.9" />
    </>
  ),
  cake: (
    <>
      <path d="M4 20h16v-6.5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2V20Z" />
      <path d="M4 15.4c1.3 1.4 2.7 1.4 4 0 1.3 1.4 2.7 1.4 4 0 1.3 1.4 2.7 1.4 4 0 1.3 1.4 2.7 1.4 4 0" />
      <path d="M12 11.5V8.8M12 5.4v.6" />
    </>
  ),
  cup: (
    <>
      <path d="M5 7h11v6.5a5.5 5.5 0 0 1-11 0V7Z" />
      <path d="M16 8.4h1.8a2.8 2.8 0 0 1 0 5.6H16" />
      <path d="M4 20h13" />
    </>
  ),
  truck: (
    <>
      <path d="M2.8 6.5h10.5v10H2.8zM13.3 10h4l3.2 3.3v3.2h-7.2z" />
      <circle cx="7" cy="18" r="1.8" />
      <circle cx="17" cy="18" r="1.8" />
    </>
  ),
  walk: (
    <>
      <circle cx="13" cy="4.6" r="1.8" />
      <path d="M11 21l1.4-5.6-2.6-2 .9-4.2 3 2 2.4 1.9" />
      <path d="M12.4 15.4 15 18l.4 3M10.6 9.4 7.4 10" />
    </>
  ),
}

export function Icon({
  name,
  size = 20,
  className = '',
  strokeWidth = 1.6,
}: {
  name: IconName
  size?: number
  className?: string
  strokeWidth?: number
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`icon ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  )
}

export type { IconName }

/* ------------------------------------------------------------------ */
/*  Small brand marks                                                  */
/* ------------------------------------------------------------------ */

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="logo" aria-label="Булошка — на главную">
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" width="40" height="40" fill="none">
          <circle cx="20" cy="20" r="19" fill="#F3DFC2" />
          <path
            d="M7 24.4c.7-6.1 5.6-10.9 13-10.9s12.3 4.8 13 10.9c-2.9 1.1-4.9-.5-7.1-.5-1.6 0-3.4 1.2-5.9 1.2s-4.3-1.2-5.9-1.2c-2.2 0-4.2 1.6-7.1.5Z"
            fill="#C98C4F"
          />
          <path d="M13.6 16.4c1.3 2 2.4 4 2.6 8.2M26.4 16.4c-1.3 2-2.4 4-2.6 8.2" stroke="#8A5A2F" strokeWidth="1.3" strokeLinecap="round" opacity=".55" />
          <circle cx="16.3" cy="21.6" r="1.15" fill="#3A2113" />
          <circle cx="23.7" cy="21.6" r="1.15" fill="#3A2113" />
          <path d="M18.6 24.4c.8.9 2 .9 2.8 0" stroke="#3A2113" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </span>
      {!compact && (
        <span className="logo__text">
          <span className="logo__name">Булошка</span>
          <span className="logo__tag">семейная пекарня</span>
        </span>
      )}
    </Link>
  )
}
