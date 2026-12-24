import type { ClickAnswer } from "@/features/portraits/types/portrait.types"

/** Without a click for this long the portrait calms down, and the next click is a first one again. */
const CALM_DOWN = 1200

/** Five clicks inside this time are a hurry that somebody poking slowly never reaches. */
const HURRY_CLICKS = 5
const HURRY_TIME = 1200

/** Clicks older than this are over, so the face does not go on answering somebody who stopped. */
const STILL_CLICKING = 800

const LAUGH_AFTER = 3
const SURPRISE_AFTER = 10
const DIZZY_AFTER = 18

/** Adds a click to the ones that belong together, or starts over after a quiet moment. */
export function countClick(clicks: readonly number[], now: number) {
  const last = clicks.at(-1)
  return last === undefined || now - last >= CALM_DOWN ? [now] : [...clicks, now]
}

export function isStillClicking(clicks: readonly number[], now: number) {
  return now - (clicks.at(-1) ?? 0) <= STILL_CLICKING
}

/** The answer grows with the number of clicks, but only a hurry goes further than a laugh. */
export function answerClicks(clicks: readonly number[]): ClickAnswer {
  const last = clicks.at(-1) ?? 0
  const fifthLast = clicks.at(-HURRY_CLICKS)
  const hurried = fifthLast !== undefined && last - fifthLast <= HURRY_TIME

  if (hurried && clicks.length >= DIZZY_AFTER) return "dizzy"
  if (hurried && clicks.length >= SURPRISE_AFTER) return "surprised"
  return clicks.length >= LAUGH_AFTER ? "happy" : "wink"
}
