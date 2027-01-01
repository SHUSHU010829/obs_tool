import styles from './filmGrain.module.css'

/** Print grain over a whole frame. Tune per overlay with the --grain variable. */
export default function FilmGrain() {
  return <div className={styles.grain} aria-hidden />
}
