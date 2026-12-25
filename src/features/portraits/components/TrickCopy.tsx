import { TRICK_CHARACTER } from "@/features/portraits/constants/body.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type TrickCopyProps = {
  name: string
  portrait: Portrait
}

/** The character once more. It does whatever the real one does. */
export function TrickCopy({ name, portrait }: TrickCopyProps) {
  return (
    <g data-prop={name} opacity="0">
      <use
        href={`#${TRICK_CHARACTER}`}
        transform={`translate(-200 ${-feetLine(portrait.height)})`}
      />
    </g>
  )
}
