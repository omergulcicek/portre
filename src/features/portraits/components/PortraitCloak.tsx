import { CLOTHES_COLORS } from "@/features/portraits/constants/palette.constants"
import { bodySize } from "@/features/portraits/helpers/body-size"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** Has a cloak that hangs down behind the legs. */
const CLOAKED: readonly Portrait["clothes"][] = ["cape", "armor", "ranger", "mantle"]

/** Behind the body, in its units. */
export function PortraitCloak({ portrait }: { portrait: Portrait }) {
  const { half, shoulder } = bodySize(portrait)
  const { clothes, clothesColor, headwear } = portrait

  if (headwear === "hood") return null
  if (CLOAKED.includes(clothes))
    return (
      <path
        d={`M${-half} ${shoulder + 2}H${half}L${half + 9} -7Q0 -2 ${-half - 9} -7Z`}
        fill={CLOTHES_COLORS[clothesColor]}
      />
    )
  return getWardrobe()?.cloak({ clothes, half, shoulder })
}
