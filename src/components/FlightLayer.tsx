import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { Mascot, type MascotTone } from './Mascot'

gsap.registerPlugin(MotionPathPlugin)

/* ------------------------------------------------------------------ */
/*  Tiny event bus so any card can launch a mascot without prop drilling */
/* ------------------------------------------------------------------ */

export interface FlightRequest {
  image: string
  tone: MascotTone
  variant: string
  from: { x: number; y: number; w: number; h: number }
  /** injectable for tests */
  id?: string
}

type Listener = (req: FlightRequest) => void
const listeners = new Set<Listener>()

let seq = 0
export function launchFlight(req: FlightRequest) {
  listeners.forEach((l) => l({ ...req, id: `${Date.now()}-${seq++}` }))
}

/** Fired when a mascot lands in the basket so the basket can react. */
export const BASKET_LAND_EVENT = 'buloshka:basket-land'

function prefersReduced() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/* ------------------------------------------------------------------ */
/*  A single mascot flight                                            */
/* ------------------------------------------------------------------ */

const SIZES: Record<string, number> = { wave: 76, spin: 72, hop: 74, wiggle: 76, swoop: 70 }

function Flight({
  req,
  target,
  onDone,
}: {
  req: FlightRequest
  target: () => DOMRect | null
  onDone: (id: string) => void
}) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const basket = target()
    const vw = window.innerWidth
    const isSmall = vw < 640
    const startX = req.from.x + req.from.w / 2
    const startY = req.from.y + req.from.h / 2
    const endX = basket ? basket.left + basket.width / 2 : vw - 44
    const endY = basket ? basket.top + basket.height / 2 : 40

    const size = isSmall ? SIZES[req.variant] * 0.82 : SIZES[req.variant]
    el.style.setProperty('--w', `${size}px`)
    el.style.setProperty('--h', `${size}px`)
    el.style.zIndex = '120'

    // --- build a swooping bezier in viewport space ---
    const dx = endX - startX
    const dy = endY - startY
    const dist = Math.hypot(dx, dy)
    // keep the whole arc on screen: lift upward, but never above the viewport
    const headroom = Math.max(28, Math.min(startY, endY) - size * 0.9)
    const lift = Math.min(headroom, 46 + dist * 0.22)
    const swing = Math.sign(dx || 1) * Math.min(110, 20 + Math.abs(dx) * 0.2)

    const c1x = startX + swing * 0.3
    const c1y = startY - lift
    const c2x = endX - swing * 0.7
    const c2y = endY - lift * 0.55

    const path = `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`

    const tl = gsap.timeline({
      onComplete: () => onDone(req.id ?? ''),
      defaults: { overwrite: 'auto' },
    })

    // 0 — pop out of the card
    gsap.set(el, {
      x: startX,
      y: startY,
      xPercent: -50,
      yPercent: -50,
      scale: 0.28,
      opacity: 0,
      rotate: -18,
      force3D: true,
    })

    tl.to(el, { opacity: 1, scale: 1, rotate: 0, duration: 0.22, ease: 'back.out(2.4)' })

    // tiny anticipation hop before takeoff
    tl.to(el, { y: startY - 16, duration: 0.16, ease: 'power2.out' }, '<0.02')

    // 1 — swoop along the curve
    tl.to(
      el,
      {
        duration: 0.9,
        ease: 'power1.inOut',
        motionPath: { path, alignOrigin: [0.5, 0.5], autoRotate: false },
      },
      '>-0.02',
    )

    // 2 — character-specific spin / tilt while flying
    if (req.variant === 'spin') {
      tl.to(el, { rotate: 380, duration: 1.05, ease: 'power1.inOut' }, '<')
    } else if (req.variant === 'wiggle') {
      tl.to(el, { rotate: 14, duration: 0.16, yoyo: true, repeat: 4, ease: 'sine.inOut' }, '<0.1')
    } else if (req.variant === 'hop') {
      tl.to(el, { scaleY: 1.14, scaleX: 0.92, transformOrigin: '50% 90%', duration: 0.18, yoyo: true, repeat: 2, ease: 'sine.inOut' }, '<')
    } else if (req.variant === 'swoop') {
      tl.to(el, { rotate: -260, duration: 1.05, ease: 'power2.inOut' }, '<')
    } else {
      tl.to(el, { rotate: 10, duration: 0.22, yoyo: true, repeat: 3, ease: 'sine.inOut' }, '<0.05')
    }

    // 3 — mid-flight swell so the character reads clearly
    tl.to(el, { scale: 1.28, duration: 0.34, ease: 'power2.out' }, '<0.05')
    tl.to(el, { scale: 0.62, duration: 0.26, ease: 'power2.in' }, '-=0.28')

    // 4 — swallow into the basket
    tl.to(el, { opacity: 0, scale: 0.16, duration: 0.18, ease: 'power2.in' }, '-=0.06')
    tl.call(() => window.dispatchEvent(new CustomEvent(BASKET_LAND_EVENT)))

    return () => {
      tl.kill()
    }
  }, [req, target, onDone])

  return (
    <div className="flight" ref={ref} aria-hidden="true">
      <span className="flight__trail" />
      <Mascot
        src={req.image}
        tone={req.tone}
        size={76}
        variant={req.variant}
        limbs="both"
        className={`flight__mascot flight__mascot--${req.variant}`}
        round={req.variant === 'spin'}
      />
      <span className="flight__spark flight__spark--a">✦</span>
      <span className="flight__spark flight__spark--b">✧</span>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Layer                                                            */
/* ------------------------------------------------------------------ */

export function FlightLayer({ getBasketRect }: { getBasketRect: () => DOMRect | null }) {
  const [items, setItems] = useState<FlightRequest[]>([])

  useEffect(() => {
    const listener: Listener = (req) => {
      if (prefersReduced()) {
        window.dispatchEvent(new CustomEvent(BASKET_LAND_EVENT))
        return
      }
      // cap concurrent flights so spamming the button never hurts performance
      setItems((prev) => [...prev.slice(-5), req])
    }
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }, [])

  const done = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id))

  return (
    <div className="flight-layer" aria-hidden="true">
      {items.map((item) => (
        <Flight key={item.id} req={item} target={getBasketRect} onDone={done} />
      ))}
    </div>
  )
}

export default FlightLayer
