import { KaftanChest } from "@/features/portraits/components/KaftanChest"
import { INK, KAFTAN } from "@/features/portraits/constants/palette.constants"

/** A shawl of fur over a robe with a crossed collar, on the chest of a bust. */
export function KaftanBust() {
  return (
    <>
      <path d="M150 316H250V420H150Z" fill={KAFTAN.robe} stroke={INK} strokeWidth="7" />
      <KaftanChest />
    </>
  )
}
