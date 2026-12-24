import { Portrait } from "@/features/portraits/components/Portrait"
import type { PortraitProps } from "@/features/portraits/components/Portrait"
import { PortraitGhost } from "@/features/portraits/components/PortraitGhost"
import type { Portrait as PortraitData } from "@/features/portraits/types/portrait.types"

type PortraitOrGhostProps = Omit<PortraitProps, "portrait" | "bare"> & {
  /** What `decodePortrait` found: `null` is nobody, and shows the ghost. */
  portrait: PortraitData | null
}

export function PortraitOrGhost({ portrait, ...props }: PortraitOrGhostProps) {
  return portrait ? <Portrait portrait={portrait} {...props} /> : <PortraitGhost {...props} />
}
