/** Small seeded generator, so server and client draw the same picture. */
export function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

export const r1 = (n: number) => Math.round(n * 10) / 10
