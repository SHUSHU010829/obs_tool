export const LIGHTS = ['morning', 'afternoon', 'night'] as const

export type Light = (typeof LIGHTS)[number]

export function isLight(value: unknown): value is Light {
  return LIGHTS.includes(value as Light)
}

export function lightAt(date: Date): Light {
  const hour = date.getHours()
  if (hour >= 5 && hour < 11) return 'morning'
  if (hour >= 11 && hour < 18) return 'afternoon'
  return 'night'
}
