import { Shapes } from "@/features/portraits/components/Shapes"
import { HELD } from "@/features/portraits/constants/held.constants"
import type { HeldName } from "@/features/portraits/constants/held.constants"

type HeldItemProps = {
  name: HeldName
}

/** The hand that holds it is at 0,0. */
export function HeldItem({ name }: HeldItemProps) {
  const { tilt, shapes } = HELD[name]
  return (
    <g transform={tilt ? `rotate(${tilt})` : undefined}>
      <Shapes shapes={shapes} />
    </g>
  )
}
