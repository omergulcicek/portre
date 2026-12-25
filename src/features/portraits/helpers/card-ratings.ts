import type { CardStats } from "@/features/portraits/constants/gitscout-card.constants"

const LOWEST = 60
const HIGHEST = 94
/** What a gold card is rated. */
const GOLD = { from: 75, to: 89 }

/** Numbers from 0 to 1 that look random and are the same for the same text: FNV-1a, then mulberry32. */
function numbersOf(text: string) {
  let state = 0x811c9dc5
  for (const letter of text) state = Math.imul(state ^ letter.charCodeAt(0), 0x01000193)
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), state | 1)
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61)
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32
  }
}

/**
 * Made-up ratings for a portrait. They come from its code, so the server, the browser and whoever
 * opens the shared link all see the same card.
 */
export function cardRatings(code: string): { rating: number; stats: CardStats } {
  const next = numbersOf(code)
  const stat = () => LOWEST + Math.floor(next() * (HIGHEST - LOWEST + 1))
  for (;;) {
    const stats: CardStats = [stat(), stat(), stat(), stat(), stat(), stat()]
    const rating = Math.round(stats.reduce((sum, value) => sum + value, 0) / stats.length)
    // About three of four draws are gold.
    if (rating >= GOLD.from && rating <= GOLD.to) return { rating, stats }
  }
}
