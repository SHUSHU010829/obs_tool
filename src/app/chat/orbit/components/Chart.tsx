import styles from '../orbit.module.css'
import { memo } from 'react'

const PLANET = { x: 232, y: 46, r: 64 }
const DOT_PITCH = 3.4

/** How dark the surface is at a point on the unit disc, 0 (lit) to 1 (shadow). */
function shade(x: number, y: number): number {
  const z = Math.sqrt(Math.max(0, 1 - x * x - y * y))
  const light = Math.max(0, x * -0.5 + y * -0.42 + z * 0.76)
  const terrain =
    Math.sin(x * 5.1 + Math.sin(y * 4.3) * 1.7) * Math.cos(y * 6.2 - x * 2.4) * 0.17 +
    Math.sin(x * 13 + y * 9) * Math.sin(y * 15 - x * 4) * 0.07
  return Math.min(1, Math.max(0.05, 1 - light * 0.95 + terrain))
}

/** The planet as a printed halftone: a 45° screen whose dots grow in shadow. */
function halftone(): string {
  const { x: cx, y: cy, r } = PLANET
  const steps = Math.ceil((r * 1.5) / DOT_PITCH)
  let path = ''
  for (let i = -steps; i <= steps; i++) {
    for (let j = -steps; j <= steps; j++) {
      const dx = (i - j) * DOT_PITCH * Math.SQRT1_2
      const dy = (i + j) * DOT_PITCH * Math.SQRT1_2
      if (dx * dx + dy * dy > r * r || cy + dy < -4) continue
      const size = Math.sqrt(shade(dx / r, dy / r)) * DOT_PITCH * 0.68
      const s = size.toFixed(2)
      const d = (size * 2).toFixed(2)
      path += `M${(cx + dx - size).toFixed(1)} ${(cy + dy).toFixed(1)}a${s} ${s} 0 1 0 ${d} 0a${s} ${s} 0 1 0 -${d} 0`
    }
  }
  return path
}

const PLANET_DOTS = halftone()

function Chart() {
  const { x, y, r } = PLANET

  return (
    <div className={styles.chart} aria-hidden>
      <div className={styles.picture}>
        {/* Sight line from the axis, with its hatched sector */}
        <svg className={styles.sector} viewBox='0 0 220 150'>
          <defs>
            <pattern
              id='orbit-hatch'
              width='5'
              height='5'
              patternUnits='userSpaceOnUse'
              patternTransform='rotate(45)'
            >
              <path d='M0 0V5' className={styles.hatch} />
            </pattern>
          </defs>
          <path d='M30 0V132L196 0Z' fill='url(#orbit-hatch)' />
          <path d='M30 132L196 0' className={styles.sight} />
        </svg>

        <svg className={styles.planet} viewBox='0 0 332 260'>
          <clipPath id='orbit-globe'>
            <circle cx={x} cy={y} r={r} />
          </clipPath>
          <circle cx={x} cy={y} r={r + 27} className={styles.orbit} />
          <circle cx={x} cy={y} r={r + 46} className={styles.orbit} />
          <circle cx={x} cy={y} r={r} className={styles.globe} />
          <path d={PLANET_DOTS} className={styles.halftone} clipPath='url(#orbit-globe)' />
          <circle cx={x - 50} cy={y + 46} r='19' className={styles.sun} />
          <g className={styles.orbiter} style={{ transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x - r - 27} cy={y} r='5' className={styles.ink} />
          </g>
          <g className={styles.orbiterSlow} style={{ transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x - r - 46} cy={y} r='5' className={styles.ring} />
          </g>
        </svg>
      </div>

      <div className={styles.tear} />
      <div className={styles.axis} />
    </div>
  )
}

export default memo(Chart)
