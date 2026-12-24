/** Times in milliseconds with the value at that time. It turns softly at each of them. */
type Track = readonly (readonly [time: number, value: number])[]

/** How far the body is up, on the 400 grid: a crouch, the jump, the landing and one soft bounce. */
const HEIGHT: Track = [
  [0, 0],
  [100, -2],
  [300, 12],
  [460, -3],
  [570, 1.5],
  [650, 0]
]

const STRETCH: Track = [
  [0, 1],
  [90, 0.972],
  [210, 1.014],
  [300, 1.004],
  [390, 1.01],
  [470, 0.975],
  [580, 1.006],
  [650, 1]
]

/** How far the head leans towards the click, 1 at the top of the jump. */
const LEAN: Track = [
  [0, 0],
  [90, -0.1],
  [310, 1],
  [510, -0.18],
  [650, 0]
]

const LEAN_ANGLE = 3

/** How much later than the body each part moves. Hair, hat, glasses move inside the head. */
const HEAD_DELAY = 25
const HAIR_DELAY = HEAD_DELAY + 28
/** A headscarf also covers the chin and the neck, so it stays closer to the face. */
const SCARF_DELAY = HEAD_DELAY + 12
const GLASSES_DELAY = HEAD_DELAY + 15
const HEADPHONES_DELAY = 30

export const HOP_DURATION = 720
const FRAMES = 45

function valueAt(track: Track, time: number) {
  const next = track.findIndex(([at]) => at > time)
  const [from, start] = track[(next === -1 ? track.length : next) - 1] ?? [0, track[0]?.[1] ?? 0]
  const [to, end] = track[next] ?? [from, start]
  if (to === from || time <= from) return start
  const progress = (time - from) / (to - from)
  return start + (end - start) * progress * progress * (3 - 2 * progress)
}

function frames(transformAt: (time: number) => string): Keyframe[] {
  return Array.from({ length: FRAMES + 1 }, (_, index) => ({
    transform: transformAt((index / FRAMES) * HOP_DURATION)
  }))
}

/** Every part only gets the difference with the part it hangs on, so nothing comes loose. */
function follow(delay: number, parentDelay: number, angle: number) {
  return frames((time) => {
    const late = (track: Track) => valueAt(track, time - delay) - valueAt(track, time - parentDelay)
    return `translateY(${(-late(HEIGHT)).toFixed(2)}px) rotate(${(angle * late(LEAN)).toFixed(3)}deg)`
  })
}

/**
 * The movement of each part of the character, by its class name.
 * `side` is where the click was, from -1 (left) to 1 (right): the head leans that way.
 */
export function hopFrames(side: number): Record<string, Keyframe[]> {
  const angle = LEAN_ANGLE * side
  return {
    "portrait-character": frames((time) => {
      const stretch = valueAt(STRETCH, time)
      const width = 1 + (1 - stretch) * 0.6
      return `translateY(${(-valueAt(HEIGHT, time)).toFixed(2)}px) scale(${width.toFixed(4)}, ${stretch.toFixed(4)})`
    }),
    "portrait-head": frames((time) => {
      const late = valueAt(HEIGHT, time - HEAD_DELAY) - valueAt(HEIGHT, time)
      const lean = angle * valueAt(LEAN, time - HEAD_DELAY)
      return `translateY(${(-late).toFixed(2)}px) rotate(${lean.toFixed(3)}deg)`
    }),
    "portrait-hair": follow(HAIR_DELAY, HEAD_DELAY, angle),
    "portrait-scarf": follow(SCARF_DELAY, HEAD_DELAY, angle),
    "portrait-glasses": follow(GLASSES_DELAY, HEAD_DELAY, angle),
    "portrait-headphones": follow(HEADPHONES_DELAY, 0, 0)
  }
}
