import { PortraitOveralls } from "@/features/portraits/components/PortraitOveralls"
import { PortraitStripes } from "@/features/portraits/components/PortraitStripes"
import { PortraitSuit } from "@/features/portraits/components/PortraitSuit"
import { PortraitSweater } from "@/features/portraits/components/PortraitSweater"
import { PortraitVarsity } from "@/features/portraits/components/PortraitVarsity"
import { isCostume } from "@/features/portraits/constants/costumes.constants"
import { SIDES, TORSO } from "@/features/portraits/constants/drawing.constants"
import {
  capeTop,
  CLOTHES_COLORS,
  clothesDetail,
  DWARVEN,
  INK,
  innerTop,
  RANGER,
  ROBE,
  SKIN_TONES,
  STAGE,
  STEEL
} from "@/features/portraits/constants/palette.constants"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** Bare shoulders that go on into the neck, without a line between the two. */
const SHOULDERS = {
  skin: "M62 420C62 356 98 330 164 316L171.5 312V308H228.5V312L236 316C302 330 338 356 338 420Z",
  line: "M62 420C62 356 98 330 164 316M236 316C302 330 338 356 338 420",
  shade: "M134 325C132 343 120 358 100 370L96 384H122C140 364 150 344 150 321Z"
}

/** Wide straps that come together at the neck, and a V between them. */
const SLEEVELESS =
  "M167 313L146 320C144 342 132 358 112 370V420H288V370C268 358 256 342 254 320L233 313C228 335 216 350 200 359C184 350 172 335 167 313Z"

/** Leaves a top under it in sight. */
const OVER_A_TOP: readonly Portrait["clothes"][] = ["overalls", "varsity", "jacket"]

type PortraitClothesProps = {
  clothes: Portrait["clothes"]
  color: Portrait["clothesColor"]
  /** A pattern instead of the color. */
  cloth?: string
  skin: Portrait["skin"]
  beard: Portrait["beard"]
  clipId: string
  /** A necklace goes between the two. */
  layer: "body" | "collar"
}

const JACKET_SIDES = [
  "M164 316C98 330 62 356 62 420H182L170 352Z",
  "M236 316C302 330 338 356 338 420H218L230 352Z"
]

export function PortraitClothes({
  clothes,
  color,
  cloth,
  skin,
  beard,
  clipId,
  layer
}: PortraitClothesProps) {
  const fill = cloth ?? CLOTHES_COLORS[color]
  const detail = clothesDetail(color)
  const line = {
    stroke: INK,
    strokeWidth: 7,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const
  }

  if (clothes === "sleeveless") {
    if (layer === "collar") return null
    const { base, shade } = SKIN_TONES[skin]

    return (
      <>
        <path d={SHOULDERS.skin} fill={base} />
        {SIDES.map((side) => (
          <path key={side} d={SHOULDERS.shade} transform={side} fill={shade} opacity="0.45" />
        ))}
        <path d={SHOULDERS.line} fill="none" {...line} />
        <path d={SLEEVELESS} fill={fill} {...line} />
      </>
    )
  }

  if (layer === "body") {
    const patterned = clothes === "sweater" || clothes === "striped"
    const top = OVER_A_TOP.includes(clothes) ? innerTop(color) : fill
    // The shirt of a suit is always white, even under a white jacket.
    const bodyFill =
      clothes === "suit"
        ? CLOTHES_COLORS.white
        : clothes === "cape"
          ? capeTop(color)
          : clothes === "armor"
            ? STEEL.base
            : clothes === "ranger"
              ? RANGER.tunic
              : clothes === "chainmail"
                ? DWARVEN.mail
                : clothes === "mantle"
                  ? ROBE.base
                  : clothes === "sorceress"
                    ? SKIN_TONES[skin].base
                    : clothes === "stage"
                      ? STAGE.sleeve
                      : top

    return (
      <>
        <path d={TORSO} fill={bodyFill} />
        {!patterned && <path d={TORSO} fill="none" {...line} />}
        {patterned && (
          <>
            <clipPath id={clipId}>
              <path d={TORSO} />
            </clipPath>
            {clothes === "sweater" ? (
              <PortraitSweater color={color} clipId={clipId} />
            ) : (
              <PortraitStripes color={color} clipId={clipId} />
            )}
          </>
        )}
        {clothes === "overalls" && <PortraitOveralls color={color} />}
      </>
    )
  }

  return (
    <>
      {clothes === "suit" && <PortraitSuit color={color} />}
      {clothes === "varsity" && <PortraitVarsity color={color} />}
      {clothes === "shirt" && (
        <>
          <path d="M162 308L200 346L172 376L144 322Z" fill={fill} {...line} />
          <path d="M238 308L200 346L228 376L256 322Z" fill={fill} {...line} />
          <circle cx="200" cy="378" r="5" fill={detail} />
        </>
      )}
      {/* A beard as wide as the collar would leave only its corners and the ends of the ribs. */}
      {clothes === "turtleneck" && beard !== "long" && (
        <>
          <path
            d="M157 292C170 304 230 304 243 292Q249 290 249 297V330C232 350 168 350 151 330V297Q151 290 157 292Z"
            fill={fill}
            {...line}
          />
          {beard !== "full" && (
            <path
              d="M174 316V326M200 319V330M226 316V326"
              fill="none"
              {...line}
              stroke={detail}
              strokeWidth="5"
            />
          )}
        </>
      )}
      {isCostume("clothes", clothes) &&
        getWardrobe()?.clothes({ clothes, fill, detail, skin: SKIN_TONES[skin].base })}
      {clothes === "jacket" && (
        <>
          {JACKET_SIDES.map((d) => (
            <path key={d} d={d} fill={fill} {...line} />
          ))}
          <path
            d="M162 306L182 372L150 362L156 348L132 344C132 326 144 312 162 306Z"
            fill={fill}
            {...line}
          />
          <path
            d="M238 306L218 372L250 362L244 348L268 344C268 326 256 312 238 306Z"
            fill={fill}
            {...line}
          />
        </>
      )}
    </>
  )
}
