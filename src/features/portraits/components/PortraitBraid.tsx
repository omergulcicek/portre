import { HAIR_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import type { braid } from "@/features/portraits/helpers/braid"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitBraidProps = {
  braid: ReturnType<typeof braid>
  color: Portrait["hairColor"]
}

/** A single braid: outlined hair with the crossings of its strands on top. */
export function PortraitBraid({ braid: { line, zigzag }, color }: PortraitBraidProps) {
  return (
    <g fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
      <path d={line} strokeWidth="21" />
      <path d={line} stroke={HAIR_COLORS[color]} strokeWidth="12" />
      <path d={zigzag} strokeWidth="2.5" />
    </g>
  )
}
