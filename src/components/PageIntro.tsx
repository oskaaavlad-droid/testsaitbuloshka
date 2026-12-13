import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const SESSION_KEY = 'buloshka:intro-shown'

/* ------------------------------------------------------------------ */
/*  The welcome croissant — a full cartoon character, drawn inline.    */
/*  Same limb language + face as the living products.                  */
/* ------------------------------------------------------------------ */

function WelcomeCroissant({ waving = false }: { waving?: boolean }) {
  return (
    <svg
      className={`wc ${waving ? 'is-waving' : ''}`}
      viewBox="0 0 320 250"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="wcDough" x1="70" y1="70" x2="250" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F8DCA9" />
          <stop offset="0.38" stopColor="#E5A75C" />
          <stop offset="0.72" stopColor="#CE8B41" />
          <stop offset="1" stopColor="#B6732F" />
        </linearGradient>
        <linearGradient id="wcDough2" x1="40" y1="120" x2="280" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F2CD96" />
          <stop offset="1" stopColor="#D3904A" />
        </linearGradient>
      </defs>

      {/* legs */}
      <g className="wc__leg wc__leg--l">
        <path d="M132 198c-5 14-8 22-11 29" stroke="#7A471F" strokeWidth="12" strokeLinecap="round" />
        <path d="M132 198c-5 14-8 22-11 29" stroke="#E6B37A" strokeWidth="8" strokeLinecap="round" />
        <ellipse cx="117" cy="231" rx="17" ry="8" fill="#7A471F" />
        <ellipse cx="117" cy="229.6" rx="14" ry="6" fill="#E6B37A" />
      </g>
      <g className="wc__leg wc__leg--r">
        <path d="M188 198c5 14 8 22 11 29" stroke="#7A471F" strokeWidth="12" strokeLinecap="round" />
        <path d="M188 198c5 14 8 22 11 29" stroke="#E6B37A" strokeWidth="8" strokeLinecap="round" />
        <ellipse cx="203" cy="231" rx="17" ry="8" fill="#7A471F" />
        <ellipse cx="203" cy="229.6" rx="14" ry="6" fill="#E6B37A" />
      </g>

      <g className="wc__body">
        <ellipse cx="160" cy="203" rx="80" ry="9" fill="#C98C4F" opacity="0.15" />

        {/* left horn — drawn first so the centre segment overlaps it */}
        <g transform="rotate(-12 70 160)">
          <path
            d="M44 176c-6-26 10-48 34-56 12-4 24-2 32 4 6 5 6 13 0 16-10 5-20 0-28 6-10 7-14 18-12 30 1 7-3 12-10 12-9 0-15-5-16-12Z"
            fill="url(#wcDough2)"
            stroke="#8A5A2F"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M62 160c-2-14 6-26 18-32" stroke="#A96C31" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
        </g>
        {/* right horn */}
        <g transform="rotate(12 250 160)">
          <path
            d="M276 176c6-26-10-48-34-56-12-4-24-2-32 4-6 5-6 13 0 16 10 5 20 0 28 6 10 7 14 18 12 30-1 7 3 12 10 12 9 0 15-5 16-12Z"
            fill="url(#wcDough2)"
            stroke="#8A5A2F"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M258 160c2-14-6-26-18-32" stroke="#A96C31" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
        </g>

        {/* centre segment: the fat middle of the croissant */}
        <path
          d="M84 192c-8-34 8-70 42-84 10-4 20-6 34-6s24 2 34 6c34 14 50 50 42 84-10 6-22 2-30-3-9-6-18 1-28-3-9-4-12-9-18-9s-9 5-18 9c-10 4-19-3-28 3-8 5-20 9-30 3Z"
          fill="url(#wcDough)"
          stroke="#8A5A2F"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* layer seams — the signature croissant ridges */}
        <g stroke="#A86A2C" strokeWidth="3.4" strokeLinecap="round" opacity="0.42">
          <path d="M124 112c-14 18-20 40-18 62" />
          <path d="M148 100c-8 24-10 48-6 70" />
          <path d="M196 112c14 18 20 40 18 62" />
          <path d="M172 100c8 24 10 48 6 70" />
        </g>
        <g stroke="#F9E2BC" strokeWidth="2.2" strokeLinecap="round" opacity="0.55">
          <path d="M118 116c-13 18-19 38-17 58" />
          <path d="M202 116c13 18 19 38 17 58" />
        </g>
        <ellipse cx="126" cy="98" rx="22" ry="10" fill="#FFF6E2" opacity="0.55" transform="rotate(-26 126 98)" />

        <g className="wc__face">
          <ellipse cx="160" cy="150" rx="27" ry="20" fill="#FFF0DA" opacity="0.78" />
          <g className="wc__eyes">
            <ellipse cx="145" cy="143" rx="6.4" ry="7.4" fill="#3A2113" />
            <ellipse cx="175" cy="143" rx="6.4" ry="7.4" fill="#3A2113" />
            <circle cx="147.3" cy="140.5" r="2.2" fill="#fff" />
            <circle cx="177.3" cy="140.5" r="2.2" fill="#fff" />
          </g>
          <ellipse cx="128" cy="156" rx="10" ry="6.2" fill="#E2706A" opacity="0.4" />
          <ellipse cx="192" cy="156" rx="10" ry="6.2" fill="#E2706A" opacity="0.4" />
          <path d="M152 155c4 7 12 7 16 0" stroke="#3A2113" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M157 162c2 2 4 2 6 0" stroke="#C9746E" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" fill="none" />
        </g>
      </g>

      {/* arms */}
      <g className="wc__arm wc__arm--l">
        <path d="M62 180c-14-6-24-18-28-32" stroke="#7A471F" strokeWidth="12" strokeLinecap="round" />
        <path d="M62 180c-14-6-24-18-28-32" stroke="#E6B37A" strokeWidth="8" strokeLinecap="round" />
        <circle cx="32" cy="144" r="11.5" fill="#7A471F" />
        <circle cx="32" cy="144" r="8.6" fill="#E6B37A" />
      </g>
      <g className="wc__arm wc__arm--r">
        <path d="M258 180c14-6 24-18 28-32" stroke="#7A471F" strokeWidth="12" strokeLinecap="round" />
        <path d="M258 180c14-6 24-18 28-32" stroke="#E6B37A" strokeWidth="8" strokeLinecap="round" />
        <circle cx="288" cy="144" r="11.5" fill="#7A471F" />
        <circle cx="288" cy="144" r="8.6" fill="#E6B37A" />
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  PageIntro                                                          */
/* ------------------------------------------------------------------ */

export function PageIntro() {
  const [visible, setVisible] = useState(true)
  const sheet = useRef<HTMLDivElement | null>(null)
  const scene = useRef<HTMLDivElement | null>(null)
  const crRef = useRef<HTMLDivElement | null>(null)
  const wishRef = useRef<HTMLDivElement | null>(null)
  const flashRef = useRef<HTMLDivElement | null>(null)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const curlRef = useRef<HTMLDivElement | null>(null)
  const shadeRef = useRef<HTMLDivElement | null>(null)
  const doneRef = useRef(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = sessionStorage.getItem(SESSION_KEY) === '1'
    const skipAll = new URLSearchParams(window.location.search).has('nointro')
    document.documentElement.classList.add('intro-lock')

    const finish = () => {
      if (doneRef.current) return
      doneRef.current = true
      sessionStorage.setItem(SESSION_KEY, '1')
      document.documentElement.classList.remove('intro-lock')
      window.dispatchEvent(new CustomEvent('buloshka:intro-done'))
      setVisible(false)
    }

    if (reduce || skipAll) {
      const t = window.setTimeout(finish, 320)
      return () => window.clearTimeout(t)
    }

    const vw = () => window.innerWidth
    const vh = () => window.innerHeight

    /** page-turn: swivel the sheet on its right edge with real perspective */
    const fold = () => {
      const f = gsap.timeline()
      // Only transform + opacity are animated: both are compositor-only, so the
      // full-screen paper never has to repaint mid-flight (crucial on phones).
      const state = { turn: 0, lift: 0 }
      const apply = () => {
        const s = sheet.current
        if (!s) return
        s.style.transform = `rotateY(${state.turn}deg) translateZ(${state.lift * 26}px) translateY(${-state.lift * 14}px)`
      }

      scene.current?.classList.add('is-turning')
      f.to('.fold__texture, .fold__spec', { opacity: 0, duration: 0.1 }, 0)
        .set(curlRef.current, { opacity: 0 })
        .set(shadeRef.current, { opacity: 0.08 })
        .to(state, { turn: 18, lift: 1, duration: 0.18, ease: 'power2.out', onUpdate: apply })
        .to(curlRef.current, { opacity: 0.9, duration: 0.2, ease: 'power1.out' }, 0)
        .to(state, { turn: 92, duration: 0.38, ease: 'power2.in', onUpdate: apply })
        .to(state, { turn: 170, duration: 0.22, ease: 'power1.out', onUpdate: apply })
        .to(shadeRef.current, { opacity: 0.46, duration: 0.38, ease: 'power1.in' }, 0.12)
      return f
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.set(crRef.current, { opacity: 0, scale: 0.58, y: 26, rotate: -7 })
      .set(wishRef.current, { opacity: 0, y: 10 })

    if (seen) {
      tl.to(crRef.current, { opacity: 1, scale: 1, y: 0, rotate: 0, duration: 0.26, ease: 'back.out(2)' })
        .to(wishRef.current, { opacity: 1, y: 0, duration: 0.14 }, '-=0.14')
        .to({}, { duration: 0.1 })
        .add(startTurn())
    } else {
      tl.to(crRef.current, { opacity: 1, scale: 1, y: 0, rotate: 0, duration: 0.36, ease: 'back.out(1.9)' })
        .to(wishRef.current, { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' }, '-=0.2')
        .to({}, { duration: 0.16 })
        .to(crRef.current, { y: -10, duration: 0.12, ease: 'sine.inOut' })
        .add(startTurn(), '-=0.03')
    }

    function startTurn() {
      const t = gsap.timeline()
      t.add(() => crRef.current?.classList.add('is-turning'))
        .to(crRef.current, {
        x: () => vw() * 0.22,
        y: () => -vh() * 0.2,
        scale: 0.46,
        duration: 0.2,
        ease: 'power2.out',
      })
        .to(wishRef.current, { opacity: 0, y: -12, duration: 0.14 }, '<')
        .to(crRef.current, { rotate: 10, duration: 0.1, yoyo: true, repeat: 1 }, '<')
        .add(fold(), '-=0.06')
      return t
    }

    tl.eventCallback('onComplete', () => {
      // warm hand-off: brief sunrise flash, then the bakery is yours
      gsap
        .timeline()
        .to(flashRef.current, { opacity: 0.92, duration: 0.1, ease: 'power1.out' })
        .to(crRef.current, { x: () => vw() * 0.9, y: () => -vh() * 0.78, scale: 0.16, autoAlpha: 0, duration: 0.2, ease: 'power2.in' }, '<')
        .to([flashRef.current, rootRef.current], { opacity: 0, duration: 0.22, ease: 'power2.out' }, '-=0.05')
        .call(finish)
    })

    return () => {
      tl.kill()
      document.documentElement.classList.remove('intro-lock')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const skip = () => {
    if (doneRef.current) return
    doneRef.current = true
    sessionStorage.setItem(SESSION_KEY, '1')
    document.documentElement.classList.remove('intro-lock')
    window.dispatchEvent(new CustomEvent('buloshka:intro-done'))
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="intro" ref={rootRef} role="presentation">
      <div className="fold" ref={scene} aria-hidden="true">
        <div className="fold__shade" ref={shadeRef} />
        <div className="fold__sheet" ref={sheet}>
          <div className="fold__face fold__face--white">
            <div className="fold__texture" />
            <div className="fold__spec" />
            <div className="fold__curl" ref={curlRef} />
          </div>
          <div className="fold__face fold__face--linen">
            <div className="fold__linen-strand" />
            <div className="fold__stamp">
              <span className="fold__stamp-year">с 1987</span>
              <span className="fold__stamp-name">Булошка</span>
              <span className="fold__stamp-sub">ручная работа · семейные рецепты</span>
            </div>
          </div>
        </div>
      </div>

      <div className="intro__char" ref={crRef}>
        <span className="intro__char-shadow" />
        <WelcomeCroissant waving />
        <div className="intro__wish" ref={wishRef}>
          <span className="intro__wish-bubble">
            Привеет!
            <i />
          </span>
        </div>
      </div>

      <div className="intro__flash" ref={flashRef} />
      <button type="button" className="intro__skip" onClick={skip}>
        пропустить
      </button>
    </div>
  )
}

export default PageIntro
