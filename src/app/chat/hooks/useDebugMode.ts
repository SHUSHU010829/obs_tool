'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'obs-debug-mode'

/** Test panel switch shared by every chat overlay, toggled from the admin page. */
export function useDebugMode(): boolean {
  const [debugMode, setDebugMode] = useState(false)

  useEffect(() => {
    setDebugMode(localStorage.getItem(STORAGE_KEY) === 'true')

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setDebugMode(e.newValue === 'true')
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return debugMode
}
