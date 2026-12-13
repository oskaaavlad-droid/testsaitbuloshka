import type { CSSProperties } from 'react'

/**
 * Mascot — tiny cartoon limbs that turn any product photo into a "living" character.
 * Used for the flying basket animation, the basket itself, reviews and the intro croissant.
 *
 * The limbs are pure SVG so they stay crisp at any size and cost nothing to load.
 */

type LimbSet = 'arms' | 'legs' | 'both'

const LIMB_COLOR: Record<string, [string, string]> = {
  // [outline, fill]
  caramel: ['#7a4720', '#e6b37a'],
  chocolate: ['#2f1b0f', '#6b4227'],
  strawberry: ['#8c2b36', '#d97a83'],
  sage: ['#4c5a3d', '#a7b893'],
  cream: ['#8a6a4d', '#f3ddbe'],
  butter: ['#9b6a22', '#f0c46c'],
}

export type MascotTone = keyof typeof LIMB_COLOR

/** One stylised arm with a mitten-like hand. Mirrored via scaleX. */
export function MascotArm({
  className = '',
  tone = 'caramel',
  side = 'left',
}: {
  className?: string
  tone?: MascotTone
  side?: 'left' | 'right'
}) {
  const [stroke, fill] = LIMB_COLOR[tone]
  return (
    <svg
      className={`mascot-arm mascot-arm--${side} ${className}`}
      viewBox="0 0 40 54"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20 50c-6-6-4-16 3-21 5-4 9-8 8-14"
        fill="none"
        stroke={stroke}
        strokeWidth="8.5"
        strokeLinecap="round"
        opacity="0.92"
      />
      <path
        d="M20 50c-6-6-4-16 3-21 5-4 9-8 8-14"
        fill="none"
        stroke={fill}
        strokeWidth="5.2"
        strokeLinecap="round"
      />
      <circle cx="31" cy="14" r="8.6" fill={stroke} opacity="0.9" />
      <circle cx="31" cy="14" r="6.4" fill={fill} />
      <path d="M28 9.5c1.6-1.4 3.6-2 5.2-1.7" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" fill="none" />
    </svg>
  )
}

/** A little shoe with a sole highlight. */
export function MascotLeg({
  className = '',
  tone = 'caramel',
  side = 'left',
}: {
  className?: string
  tone?: MascotTone
  side?: 'left' | 'right'
}) {
  const [stroke, fill] = LIMB_COLOR[tone]
  return (
    <svg
      className={`mascot-leg mascot-leg--${side} ${className}`}
      viewBox="0 0 34 40"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M16 3v17c0 5-3 8-8 11" fill="none" stroke={stroke} strokeWidth="9" strokeLinecap="round" opacity="0.92" />
      <path d="M16 3v17c0 5-3 8-8 11" fill="none" stroke={fill} strokeWidth="5.6" strokeLinecap="round" />
      <ellipse cx="10" cy="33" rx="12.5" ry="5.6" fill={stroke} opacity="0.9" />
      <ellipse cx="10" cy="32.4" rx="10.6" ry="4.2" fill={fill} />
    </svg>
  )
}

export interface MascotProps {
  /** product photo url (small, square-ish) */
  src: string
  alt?: string
  tone?: MascotTone
  /** pixel size of the body */
  size?: number
  limbs?: LimbSet
  /** unique class hook for per-product choreography (croissant waves, donut spins…) */
  variant?: string
  /** extra class for positioning */
  className?: string
  style?: CSSProperties
  /** renders a round photo mask instead of the soft blob mask */
  round?: boolean
}

/**
 * Mascot body = the food photo with a soft organic mask + cartoon limbs.
 * `--mascot-arm-origin` etc. are set inline so CSS keyframes can rotate from the shoulder.
 */
export function Mascot({
  src,
  alt = '',
  tone = 'caramel',
  size = 64,
  limbs = 'both',
  variant = '',
  className = '',
  style,
  round = false,
}: MascotProps) {
  const showArms = limbs === 'arms' || limbs === 'both'
  const showLegs = limbs === 'legs' || limbs === 'both'
  const armStyle = { width: size * 0.44, height: size * 0.6, ['--tone-w' as string]: `${size}px` }

  return (
    <span
      className={`mascot ${round ? 'mascot--round' : ''} ${className}`}
      style={{ width: size, height: size, ...style }}
      data-variant={variant || undefined}
    >
      {showLegs && (
        <span className="mascot__legs" aria-hidden="true">
          <MascotLeg tone={tone} side="left" className="mascot__leg mascot__leg--l" />
          <MascotLeg tone={tone} side="right" className="mascot__leg mascot__leg--r" />
        </span>
      )}
      {showArms && (
        <>
          <span className="mascot__arm-holder mascot__arm-holder--l" aria-hidden="true">
            <MascotArm tone={tone} side="left" className="mascot__arm mascot__arm--l" />
          </span>
          <span className="mascot__arm-holder mascot__arm-holder--r" aria-hidden="true">
            <MascotArm tone={tone} side="right" className="mascot__arm mascot__arm--r" />
          </span>
        </>
      )}
      <span className="mascot__body">
        <img src={src} alt={alt} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <span className="mascot__shine" aria-hidden="true" />
        {showArms && (
          <span className="mascot__face" aria-hidden="true">
            <i className="mascot__eye mascot__eye--l" />
            <i className="mascot__eye mascot__eye--r" />
            <i className="mascot__blush mascot__blush--l" />
            <i className="mascot__blush mascot__blush--r" />
            <i className="mascot__smile" />
          </span>
        )}
      </span>
      <span className="sr-only" style={{ display: 'none' }} aria-hidden="true">{armStyle && ''}</span>
    </span>
  )
}

export default Mascot
