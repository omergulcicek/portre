import { Shapes } from "@/features/portraits/components/Shapes"
import { INK } from "@/features/portraits/constants/palette.constants"
import type { Shape } from "@/features/portraits/types/shape.types"

type TrickPropProps = {
  /** Its `data-prop`, or several to draw it more than once. */
  name: string | readonly string[]
  shapes: readonly Shape[]
}

/** A small drawing with its middle at 0,0, hidden until the trick moves it. */
export function TrickProp({ name, shapes }: TrickPropProps) {
  return [name].flat().map((each) => (
    <g
      key={each}
      data-prop={each}
      opacity="0"
      stroke={INK}
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <Shapes shapes={shapes} />
    </g>
  ))
}
