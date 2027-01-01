'use client'

import styles from '../zen.module.css'
import { motion } from 'framer-motion'
import { memo } from 'react'

const WIDTH = 360
const HEIGHT = 220
const GROOVE = 7
// Furrows run past the viewBox so wide or tall sources show more gravel rather
// than cropping the stones.
const BLEED_X = 2400
const BLEED_ROWS = 24
const BASE_RINGS = 3
const MAX_RINGS = 10

type Island = { cx: number; cy: number; rx: number; ry: number }

const MAIN: Island = { cx: 118, cy: 128, rx: 66, ry: 24 }
const SMALL: Island = { cx: 246, cy: 168, rx: 24, ry: 10 }

/** One raked furrow: the shaded side, and the lit edge just below it. */
function Furrow({ y }: { y: number }) {
  return (
    <>
      <path d={`M${-BLEED_X} ${y}H${WIDTH + BLEED_X}`} className={styles.furrowShade} />
      <path d={`M${-BLEED_X} ${y + 1.6}H${WIDTH + BLEED_X}`} className={styles.furrowLight} />
    </>
  )
}

function Rings({ island, count }: { island: Island; count: number }) {
  // Outermost first: each ring is filled with sand so it covers what it crosses.
  return Array.from({ length: count }, (_, i) => count - i).map(n => {
    const ellipse = {
      cx: island.cx,
      rx: island.rx + n * GROOVE,
      ry: island.ry + n * GROOVE * 0.72,
    }
    return (
      <motion.g
        key={n}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 4, ease: 'easeInOut' }}
      >
        <ellipse {...ellipse} cy={island.cy + 1.6} className={styles.ringLight} />
        <ellipse {...ellipse} cy={island.cy} className={styles.ringShade} />
      </motion.g>
    )
  })
}

/**
 * Raked gravel around three stones. The garden keeps time: every half hour of
 * study adds one more ring around the stones.
 */
function StoneGarden({ halfHours }: { halfHours: number }) {
  const rings = Math.min(MAX_RINGS, BASE_RINGS + halfHours)

  return (
    <svg
      className={styles.gardenArt}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio='xMinYMid meet'
      aria-hidden
    >
      <defs>
        <linearGradient id='zen-stone' x1='0.2' y1='0' x2='0.7' y2='1'>
          <stop offset='0' className={styles.stoneLit} />
          <stop offset='1' className={styles.stoneDark} />
        </linearGradient>
      </defs>

      {Array.from({ length: Math.ceil(HEIGHT / GROOVE) + BLEED_ROWS * 2 }, (_, i) => (
        <Furrow key={i} y={(i - BLEED_ROWS) * GROOVE + 3} />
      ))}

      <Rings island={SMALL} count={Math.min(5, rings)} />
      <Rings island={MAIN} count={rings} />

      {/* Main pair, standing on a bed of moss */}
      <ellipse cx='122' cy='134' rx='68' ry='21' className={styles.stoneShadow} />
      <path
        d='M54 130C56 119 70 114 84 115C98 109 128 110 142 115C160 113 180 120 183 130C184 142 156 150 120 150C82 150 52 143 54 130Z'
        className={styles.moss}
      />
      <path
        d='M70 131C67 112 72 88 84 70C90 60 101 57 108 64C118 74 127 96 131 130C118 139 84 140 70 131Z'
        fill='url(#zen-stone)'
      />
      <path
        d='M84 70C90 60 101 57 108 64C110 78 104 92 106 110C96 100 88 86 84 70Z'
        className={styles.stoneFacet}
      />
      <path
        d='M124 134C121 121 130 108 145 105C158 103 169 114 172 130C164 140 134 142 124 134Z'
        fill='url(#zen-stone)'
      />
      <path
        d='M130 116C134 109 140 106 145 105C153 104 160 108 165 115C154 113 142 113 130 116Z'
        className={styles.stoneFacet}
      />
      <path
        d='M62 133C68 126 80 128 88 132C98 127 112 129 120 134C130 129 142 131 148 136C140 145 120 148 104 147C84 147 64 142 62 133Z'
        className={styles.mossFront}
      />

      {/* Low stone, off on its own */}
      <ellipse cx='249' cy='171' rx='25' ry='8' className={styles.stoneShadow} />
      <path
        d='M224 170C224 160 234 153 246 153C259 152 269 161 269 170C262 177 232 178 224 170Z'
        fill='url(#zen-stone)'
      />
      <path
        d='M229 161C234 155 240 153 246 153C253 153 259 155 263 159C252 158 240 158 229 161Z'
        className={styles.stoneFacet}
      />
    </svg>
  )
}

export default memo(StoneGarden)
