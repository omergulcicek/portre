import { bump } from "@/features/portraits/helpers/track"
import type { Point, PropPose } from "@/features/portraits/types/trick.types"

/** Sparkles in a ring around a point, one shortly after the other. */
export function twinkle(
  names: readonly string[],
  time: number,
  at: number,
  middle: Point,
  radius: number
): Record<string, PropPose> {
  return Object.fromEntries(
    names.map((name, index) => {
      const size = bump(time, at + index * 90, 200, 420)
      const angle = ((index + 0.3) / names.length) * Math.PI * 2
      return [
        name,
        {
          x: middle.x + Math.cos(angle) * radius,
          y: middle.y + Math.sin(angle) * radius * 1.2,
          turn: 70 * size,
          width: size,
          stretch: size,
          opacity: size > 0 ? 1 : 0
        }
      ]
    })
  )
}
