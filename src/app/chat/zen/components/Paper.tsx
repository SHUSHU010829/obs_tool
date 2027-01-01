import { r1, seeded } from '../random'
import styles from '../zen.module.css'
import { memo } from 'react'

const TILE = 420

const random = seeded(23)
const at = () => r1(random() * TILE)

/** Bits of bark and husk left in the pulp. */
const SPECKS = Array.from({ length: 95 }, () => {
  const r = random() < 0.12 ? 1 + random() * 0.5 : 0.35 + random() * 0.5
  return { d: `M${at()} ${at()}h.01`, width: r1(r * 2) }
})

/** Short curled fibres. */
const FIBRES = Array.from({ length: 16 }, () => {
  const length = 4 + random() * 9
  const angle = random() * Math.PI * 2
  const dx = Math.cos(angle) * length
  const dy = Math.sin(angle) * length
  const bend = (random() - 0.5) * 7
  return `M${at()} ${at()}q${r1(dx / 2 - bend)} ${r1(dy / 2 + bend)} ${r1(dx)} ${r1(dy)}`
}).join('')

/** The stock itself: pulp tooth, specks and fibres, plus the worn-ink filter. */
function Paper() {
  return (
    <>
      <div className={styles.tooth} aria-hidden />
      <svg className={styles.pulp} aria-hidden>
        <defs>
          <pattern id='zen-pulp' width={TILE} height={TILE} patternUnits='userSpaceOnUse'>
            {SPECKS.map(({ d, width }) => (
              <path key={d} d={d} strokeWidth={width} />
            ))}
            <path d={FIBRES} strokeWidth='0.7' />
          </pattern>
          {/* Type bars never strike quite evenly */}
          <filter id='zen-typed' x='-2%' y='-5%' width='104%' height='110%'>
            <feTurbulence type='fractalNoise' baseFrequency='0.55' numOctaves='2' seed='3' />
            <feDisplacementMap in='SourceGraphic' scale='1' />
          </filter>
        </defs>
        <rect width='100%' height='100%' fill='url(#zen-pulp)' />
      </svg>
    </>
  )
}

export default memo(Paper)
