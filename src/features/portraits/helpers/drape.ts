/** How something hangs around a neck, the same on both sides of the middle at x = 200. */
export type Drape = {
  /** From the middle to each end. */
  width: number
  top: number
  bottom: number
  /** 0 is a round, even fall. Towards 1, a weight in the middle pulls it into a point. */
  pull: number
}

type Point = readonly [x: number, y: number]

/** The left half: from the end at the neck down to the middle. */
function halfCurve({ width, top, bottom, pull }: Drape): readonly [Point, Point, Point, Point] {
  const depth = bottom - top
  return [
    [200 - width, top],
    [200 - width * (0.98 - 0.12 * pull), top + depth * 0.56],
    [200 - width * (0.58 - 0.36 * pull), bottom - depth * 0.2 * pull],
    [200, bottom]
  ]
}

export function drape(fall: Drape) {
  const [start, down, along, middle] = halfCurve(fall)
  const at = ([x, y]: Point) => `${x} ${y}`
  const mirrored = ([x, y]: Point) => `${400 - x} ${y}`

  return `M${at(start)}C${at(down)} ${at(along)} ${at(middle)}C${mirrored(along)} ${mirrored(down)} ${mirrored(start)}`
}

const STEPS = 200

/** Beads side by side on it, from `small` at the ends to `large` in the middle. */
export function beadsOn(fall: Drape, small: number, large: number) {
  const [a, b, c, d] = halfCurve(fall)
  const at = (t: number, axis: 0 | 1) =>
    (1 - t) ** 3 * a[axis] +
    3 * (1 - t) ** 2 * t * b[axis] +
    3 * (1 - t) * t ** 2 * c[axis] +
    t ** 3 * d[axis]
  const round = (value: number) => Math.round(value * 10) / 10

  const beads = [{ x: 200, y: d[1], r: large }]
  let last = { x: 200, y: d[1], r: large }
  for (let step = STEPS - 1; step >= 0; step--) {
    const t = step / STEPS
    const next = { x: at(t, 0), y: at(t, 1), r: small + (large - small) * t }
    if (Math.hypot(next.x - last.x, next.y - last.y) < next.r + last.r) continue

    last = next
    const [y, r] = [round(next.y), round(next.r)]
    beads.push({ x: round(next.x), y, r }, { x: round(400 - next.x), y, r })
  }
  return beads
}
