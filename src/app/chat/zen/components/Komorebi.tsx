import styles from '../zen.module.css'
import { memo } from 'react'

type Point = [number, number]

/** Small seeded generator, so server and client draw the same tree. */
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

const r1 = (n: number) => Math.round(n * 10) / 10

/** One branch as a curve from a to b via c, with leaves hanging off both sides. */
function branch(random: () => number, a: Point, c: Point, b: Point, leaves: number, size: number) {
  const shapes: string[] = []
  for (let i = 1; i <= leaves; i++) {
    const t = i / leaves
    const u = 1 - t
    const x = u * u * a[0] + 2 * u * t * c[0] + t * t * b[0]
    const y = u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]
    const heading = Math.atan2(
      u * (c[1] - a[1]) + t * (b[1] - c[1]),
      u * (c[0] - a[0]) + t * (b[0] - c[0])
    )
    const angle = heading + (i % 2 ? 1 : -1) * (0.45 + random() * 0.7)
    const length = size * (0.65 + random() * 0.6)
    const width = length * (0.24 + random() * 0.12)
    const [dx, dy] = [Math.cos(angle), Math.sin(angle)]
    const [mx, my] = [x + dx * length * 0.42, y + dy * length * 0.42]
    const tip = `${r1(x + dx * length)} ${r1(y + dy * length)}`
    shapes.push(
      `M${r1(x)} ${r1(y)}Q${r1(mx - dy * width)} ${r1(my + dx * width)} ${tip}` +
        `Q${r1(mx + dy * width)} ${r1(my - dx * width)} ${r1(x)} ${r1(y)}Z`
    )
  }
  return { stem: `M${a}Q${c} ${b}`, leaves: shapes.join('') }
}

const farRandom = seeded(41)
const FAR = [
  branch(farRandom, [430, -30], [250, 40], [70, 30], 17, 62),
  branch(farRandom, [420, 60], [300, 150], [170, 250], 15, 60),
  branch(farRandom, [430, 250], [340, 340], [250, 470], 13, 56),
]

const nearRandom = seeded(97)
const NEAR = [
  branch(nearRandom, [400, -40], [300, 90], [150, 130], 15, 46),
  branch(nearRandom, [410, 110], [350, 210], [280, 310], 12, 42),
]

const spotRandom = seeded(7)
const SPOTS = Array.from({ length: 18 }, () => {
  const y = spotRandom() * 560
  const r = 9 + spotRandom() * 17
  return { cx: r1(60 + spotRandom() * 290), cy: r1(y), rx: r1(r), ry: r1(r * 1.35) }
})

function Foliage({ branches }: { branches: typeof FAR }) {
  return (
    <svg viewBox='0 0 360 640' preserveAspectRatio='xMaxYMin slice'>
      {branches.map(({ stem, leaves }) => (
        <g key={stem}>
          <path d={stem} className={styles.stem} />
          <path d={leaves} className={styles.leaves} />
        </g>
      ))}
    </svg>
  )
}

/**
 * Sunlight through leaves, falling on a plastered wall. Each layer is blurred
 * once and then only moved, which keeps the sway cheap inside OBS.
 */
function Komorebi() {
  return (
    <div className={styles.wall} aria-hidden>
      <div className={`${styles.layer} ${styles.far}`}>
        <Foliage branches={FAR} />
      </div>
      <div className={`${styles.layer} ${styles.spots}`}>
        <svg viewBox='0 0 360 640' preserveAspectRatio='xMaxYMin slice'>
          {SPOTS.map(spot => (
            <ellipse key={`${spot.cx}-${spot.cy}`} {...spot} />
          ))}
        </svg>
      </div>
      <div className={`${styles.layer} ${styles.near}`}>
        <Foliage branches={NEAR} />
      </div>
      <div className={styles.plaster} />
    </div>
  )
}

export default memo(Komorebi)
