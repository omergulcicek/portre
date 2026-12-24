const START = 1200
const PER_CHARACTER = 45
const SHORTEST = 2000
const LONGEST = 5000

/** How long it takes to notice a line and read it, in milliseconds. */
export function readingTime(text: string) {
  return Math.min(LONGEST, Math.max(SHORTEST, START + PER_CHARACTER * text.length))
}
