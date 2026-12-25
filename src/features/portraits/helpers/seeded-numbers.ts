/** Numbers from 0 to 1 that look random, but are the same ones every time. */
export function seededNumbers(seed: number) {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}
