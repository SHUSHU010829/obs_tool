'use client'

import { deckle } from '../deckle'
import { Light } from '../light'
import styles from '../zen.module.css'
import { ReactNode, useLayoutEffect, useMemo, useRef, useState } from 'react'

/**
 * Cuts its children to a hand-torn outline. The outline is drawn for the exact
 * size of the source, so the fibres never stretch, and only changes on resize.
 */
export default function TornSheet({
  light,
  children,
}: {
  light: Light
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ width: number; height: number } | null>(null)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const measure = () =>
      setSize({ width: element.clientWidth, height: element.clientHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const torn = useMemo(() => (size ? deckle(size.width, size.height) : null), [size])

  return (
    <div ref={ref} className={styles.sheetStage} data-light={light}>
      {torn && (
        <svg className={styles.shadow} aria-hidden>
          <path d={torn.outline} />
        </svg>
      )}
      <div
        className={styles.frame}
        style={torn ? { clipPath: `path('${torn.outline}')` } : undefined}
      >
        {children}
        {torn && (
          <svg className={styles.lip} aria-hidden>
            <path d={torn.face} className={styles.lipShade} />
            <path d={torn.outline + torn.face} className={styles.lipCore} />
          </svg>
        )}
      </div>
    </div>
  )
}
