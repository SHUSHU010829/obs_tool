import styles from '../y2k.module.css'

const STAR = 'M50 0C53 34 58 44 100 50C58 56 53 66 50 100C47 66 42 56 0 50C42 44 47 34 50 0Z'

/** Iridescent disc tilted out of its frame, pinned by a chrome star. */
export default function Disc() {
  return (
    <div className={styles.discStage} aria-hidden>
      <div className={styles.frame} />
      <div className={styles.discTilt}>
        <div className={styles.disc} />
      </div>
      <svg className={styles.star} viewBox='0 0 100 100'>
        <defs>
          <linearGradient id='y2k-chrome' x1='0.3' y1='0' x2='0.7' y2='1'>
            <stop offset='0' stopColor='#ffffff' />
            <stop offset='0.34' stopColor='#8d8582' />
            <stop offset='0.46' stopColor='#2a2727' />
            <stop offset='0.56' stopColor='#6d6464' />
            <stop offset='0.72' stopColor='#f4efe8' />
            <stop offset='1' stopColor='#ffffff' />
          </linearGradient>
          <linearGradient id='y2k-prism' x1='0' y1='0.3' x2='1' y2='0.7'>
            <stop offset='0.3' stopColor='#ff5a36' stopOpacity='0' />
            <stop offset='0.42' stopColor='#ff7a3c' />
            <stop offset='0.5' stopColor='#7dffb0' />
            <stop offset='0.58' stopColor='#5b8cff' />
            <stop offset='0.7' stopColor='#b06bff' stopOpacity='0' />
          </linearGradient>
        </defs>
        <path d={STAR} fill='url(#y2k-chrome)' />
        <path d={STAR} fill='none' stroke='url(#y2k-prism)' strokeWidth='1.6' />
      </svg>
    </div>
  )
}
