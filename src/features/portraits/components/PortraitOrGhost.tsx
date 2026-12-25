import { Portrait } from "@/features/portraits/components/Portrait"
import { PortraitGhost } from "@/features/portraits/components/PortraitGhost"
import type { PortraitGhostProps } from "@/features/portraits/components/PortraitGhost"
import type { Portrait as PortraitData } from "@/features/portraits/types/portrait.types"

type PortraitOrGhostProps = PortraitGhostProps & {
  /** What `decodePortrait` found: `null` is nobody, and shows the ghost. */
  portrait: PortraitData | null
}

export function PortraitOrGhost({ portrait, brand, ...props }: PortraitOrGhostProps) {
  return portrait ? (
    <Portrait portrait={portrait} {...props} />
  ) : (
    <PortraitGhost brand={brand} {...props} />
  )
}
