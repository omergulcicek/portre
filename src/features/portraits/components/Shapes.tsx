import type { Shape } from "@/features/portraits/types/shape.types"

type ShapesProps = {
  shapes: readonly Shape[]
}

/** The line comes from the group around it. */
export function Shapes({ shapes }: ShapesProps) {
  return shapes.map(({ fill = "none", ...shape }) => (
    // One line on top of a wider one has the same path.
    <path key={`${shape.strokeWidth}${shape.d}`} fill={fill} {...shape} />
  ))
}
