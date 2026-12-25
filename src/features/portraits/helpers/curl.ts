type Point = readonly [x: number, y: number]

const STEP = 5

/** Points at even distances along the line through these points. */
function walk(points: readonly Point[]) {
  const steps: { x: number; y: number; angle: number }[] = []
  let rest = 0
  points.slice(1).forEach(([x, y], index) => {
    const [fromX, fromY] = points[index] ?? [x, y]
    const length = Math.hypot(x - fromX, y - fromY)
    const angle = Math.atan2(y - fromY, x - fromX)
    for (; rest < length; rest += STEP)
      steps.push({ x: fromX + Math.cos(angle) * rest, y: fromY + Math.sin(angle) * rest, angle })
    rest -= length
  })
  return steps
}

/** A lock of hair as the path of a line: it follows the points, and curls to both sides of them. */
export function curl(points: readonly Point[], width: number, length: number, start = 0) {
  const line = walk(points).map(({ x, y, angle }, index) => {
    const side = Math.sin(start + (index * STEP * 2 * Math.PI) / length) * width
    return `${Math.round(x - Math.sin(angle) * side)} ${Math.round(y + Math.cos(angle) * side)}`
  })
  return `M${line.join("L")}`
}
