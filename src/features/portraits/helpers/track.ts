/** Times in milliseconds with the value at that time. It turns softly at each of them. */
export type Track = readonly (readonly [time: number, value: number])[]

export function valueAt(track: Track, time: number) {
  const next = track.findIndex(([at]) => at > time)
  const [from, start] = track[(next === -1 ? track.length : next) - 1] ?? [0, track[0]?.[1] ?? 0]
  const [to, end] = track[next] ?? [from, start]
  if (to === from || time <= from) return start
  const progress = (time - from) / (to - from)
  return start + (end - start) * progress * progress * (3 - 2 * progress)
}

/** How far a time is between two others, from 0 to 1. */
export const between = (time: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (time - from) / (to - from)))

/** Up to 1 and back to 0 around one moment. */
export function bump(time: number, at: number, before: number, after = before) {
  const away = time < at ? (at - time) / before : (time - at) / after
  return away >= 1 ? 0 : (1 + Math.cos(Math.PI * away)) / 2
}

/** 1 in between, with soft ends. */
export const during = (time: number, from: number, to: number, soft: number) =>
  valueAt(
    [
      [from, 0],
      [from + soft, 1],
      [to - soft, 1],
      [to, 0]
    ],
    time
  )

/** Something thrown: 0 at both ends, 1 at the top. */
export const arc = (progress: number) => 4 * progress * (1 - progress)
