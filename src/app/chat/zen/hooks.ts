'use client'

import { Light, lightAt } from './light'
import { useEffect, useState } from 'react'

/** The light for the local time of day, unless the URL pins one. */
export function useLight(fixed?: Light): Light {
  const [light, setLight] = useState<Light>(fixed ?? 'afternoon')

  useEffect(() => {
    if (fixed) {
      setLight(fixed)
      return
    }
    const update = () => setLight(lightAt(new Date()))
    update()
    const id = setInterval(update, 60_000)
    return () => clearInterval(id)
  }, [fixed])

  return light
}
