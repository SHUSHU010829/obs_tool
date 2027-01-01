import { r1, seeded } from './random'

const STEP = 2.5

/** Smooth 1-D noise in 0..1, with bumps about `period` pixels long. */
function noise(random: () => number, length: number, period: number) {
  const knots = Array.from({ length: Math.ceil(length / period) + 2 }, random)
  return (distance: number) => {
    const at = distance / period
    const i = Math.floor(at)
    const t = at - i
    const ease = t * t * (3 - 2 * t)
    return knots[i] * (1 - ease) + knots[i + 1] * ease
  }
}

/**
 * The outline of a torn sheet, and the line where its printed face gives way to
 * bare core. Between the two lies the pale, fibrous lip of the tear.
 */
export function deckle(width: number, height: number): { outline: string; face: string } {
  const random = seeded(61)
  const outline: string[] = []
  const face: string[] = []

  // Each side runs clockwise; `place` turns (along, inward) into x and y.
  const sides: [number, (along: number, inward: number) => [number, number]][] = [
    [width, (a, d) => [a, d]],
    [height, (a, d) => [width - d, a]],
    [width, (a, d) => [width - a, height - d]],
    [height, (a, d) => [d, height - a]],
  ]

  for (const [length, place] of sides) {
    const sweep = noise(random, length, 46)
    const bite = noise(random, length, 13)
    const lip = noise(random, length, 21)

    for (let along = 5; along < length - 5; along += STEP) {
      const edge = sweep(along) * 3.6 + bite(along) ** 3 * 4.2 + random() * 0.9
      const core = edge + 0.5 + lip(along) ** 2 * 5 + random() * 1.1
      outline.push(place(along, edge).map(r1).join(' '))
      face.push(place(along, core).map(r1).join(' '))
    }
  }

  return { outline: `M${outline.join('L')}Z`, face: `M${face.join('L')}Z` }
}
