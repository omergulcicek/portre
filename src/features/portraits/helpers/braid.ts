type Point = readonly [x: number, y: number]

/** A start point followed by cubic curves, three points each. */
export type Strand = readonly Point[]

const STEPS = 40

function pointAt([a, b, c, d]: readonly Point[], t: number): Point {
  if (!a || !b || !c || !d) return [0, 0]
  const s = 1 - t
  const mix = (axis: 0 | 1) =>
    s ** 3 * a[axis] + 3 * s * s * t * b[axis] + 3 * s * t * t * c[axis] + t ** 3 * d[axis]
  return [mix(0), mix(1)]
}

/**
 * The center line of a braid and the zigzag where its strands cross.
 * `width` is how far the zigzag swings, `link` is the length of one crossing.
 */
export function braid(strand: Strand, width: number, link: number) {
  const curves = Array.from({ length: (strand.length - 1) / 3 }, (_, index) =>
    strand.slice(index * 3, index * 3 + 4)
  )
  const points = curves.flatMap((curve) =>
    Array.from({ length: STEPS }, (_, step) => pointAt(curve, (step + 0.5) / STEPS))
  )

  let walked = 0
  let side = 1
  let zigzag = ""
  points.forEach(([x, y], index) => {
    const [fromX, fromY] = points[index - 1] ?? [x, y]
    const length = Math.hypot(x - fromX, y - fromY)
    walked += length
    if (walked < link) return
    walked -= link
    side = -side
    const offset = (side * width) / 2 / length
    zigzag += `${zigzag ? "L" : "M"}${(x - (y - fromY) * offset).toFixed(1)} ${(y + (x - fromX) * offset).toFixed(1)}`
  })

  const [start, ...rest] = strand
  return { line: `M${start?.join(" ")}C${rest.map((point) => point.join(" ")).join(" ")}`, zigzag }
}
