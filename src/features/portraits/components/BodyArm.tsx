import type { HeldName } from "@/features/portraits/constants/held.constants"
import {
  capeTop,
  CLOTHES_COLORS,
  clothesPattern,
  DWARVEN,
  GOWN,
  HEADWEAR_COLORS,
  innerTop,
  RANGER,
  ROBE,
  SKIN_TONES,
  STAGE,
  STEEL,
  varsitySleeves
} from "@/features/portraits/constants/palette.constants"
import type { BodySize } from "@/features/portraits/helpers/body-size"
import { chainMail } from "@/features/portraits/helpers/chain-mail"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type BodyArmProps = {
  portrait: Portrait
  size: BodySize
  side: "left" | "right"
  held?: HeldName
  /** A pattern instead of the color. */
  fill?: string
}

const SHORT_SLEEVES: readonly Portrait["clothes"][] = ["tee", "striped", "overalls", "gala"]

const BARE: readonly Portrait["clothes"][] = ["sleeveless", "sorceress"]

/** Hangs down. The class and the origin let CSS turn it around the shoulder. */
export function BodyArm({ portrait, size, side, held, fill }: BodyArmProps) {
  const { clothesColor } = portrait
  const { x, y, length } = size.arm
  const hooded = portrait.headwear === "hood"
  const clothes = hooded ? "sweater" : portrait.clothes
  const short = SHORT_SLEEVES.includes(clothes)
  const skin = SKIN_TONES[portrait.skin].base
  const cloth = hooded
    ? HEADWEAR_COLORS[portrait.headwearColor].base
    : clothes === "varsity"
      ? varsitySleeves(clothesColor)
      : clothes === "overalls"
        ? innerTop(clothesColor)
        : clothes === "cape"
          ? capeTop(clothesColor)
          : clothes === "armor"
            ? STEEL.base
            : clothes === "ranger"
              ? RANGER.coat
              : clothes === "chainmail"
                ? DWARVEN.mail
                : clothes === "mantle"
                  ? ROBE.base
                  : clothes === "stage"
                    ? STAGE.sleeve
                    : (fill ?? CLOTHES_COLORS[clothesColor])
  const sleeve = (end: number) =>
    `M${x - 2} ${y - 2}Q${x + 3} ${y - 3} ${x + 4.5} ${y + 3}L${x + 5} ${y + end}H${x - 1}Z`
  const cuff = (from: number, to: number) => `M${x - 1} ${y + from}H${x + 5}V${y + to}H${x - 1}Z`
  const wrist = length - 1
  const wardrobe = getWardrobe()
  const hand = { x: x + 2, y: y + length }
  const item = held && (
    // The translate is an attribute, and a trick turns the group inside it.
    <g transform={`translate(${hand.x} ${hand.y})`}>
      <g className={`portrait-held-${side}`}>{wardrobe?.item(held)}</g>
    </g>
  )
  const over = held !== undefined && wardrobe?.isOver(held)

  return (
    <g transform={side === "left" ? "scale(-1 1)" : undefined}>
      <g className={`portrait-arm-${side}`} style={{ transformOrigin: `${x}px ${y}px` }}>
        {!over && item}
        <circle cx={hand.x} cy={hand.y} r="3.2" fill={skin} />
        <path d={sleeve(wrist)} fill={short || BARE.includes(clothes) ? skin : cloth} />
        {short && <path d={sleeve(length * 0.45)} fill={cloth} />}
        {clothes === "striped" && (
          <path
            d={`M${x} ${y + 1.4}H${x + 3.7}M${x} ${y + 4.6}H${x + 4.1}`}
            stroke={clothesPattern(clothesColor)}
            strokeWidth="1.5"
            strokeLinecap="butt"
          />
        )}
        {(clothes === "varsity" || clothes === "sweater") && (
          <path
            d={cuff(wrist - 2.6, wrist)}
            fill={
              hooded ? HEADWEAR_COLORS[portrait.headwearColor].shade : CLOTHES_COLORS[clothesColor]
            }
          />
        )}
        {clothes === "ranger" && <path d={cuff(wrist - 2, wrist)} fill={RANGER.cuff} />}
        {clothes === "chainmail" && (
          <>
            <path
              d={chainMail({
                left: x - 1.1,
                top: y + length * 0.3,
                columns: 3,
                rows: 5,
                size: 0.8
              })}
              fill="none"
              stroke={DWARVEN.link}
              strokeWidth="0.5"
            />
            <path d={sleeve(length * 0.28)} fill={DWARVEN.leather} />
            <path d={cuff(wrist - 4.6, wrist)} fill={DWARVEN.leather} />
          </>
        )}
        {clothes === "sorceress" && <path d={cuff(length * 0.36, wrist)} fill={cloth} />}
        {clothes === "spySuit" && (
          <path
            d={cuff(wrist - 3.4, wrist)}
            fill={CLOTHES_COLORS.black}
            stroke={STEEL.shade}
            strokeWidth="0.8"
          />
        )}
        {clothes === "gown" && (
          <>
            <path d={cuff(length * 0.5, wrist)} fill={GOWN.sleeve} />
            <path
              d={`M${x + 1} ${y + length * 0.6}V${y + wrist - 2}M${x + 3} ${y + length * 0.68}V${y + wrist - 1.6}`}
              stroke={GOWN.sleeveFold}
              strokeWidth="0.7"
            />
          </>
        )}
        {clothes === "suit" && <path d={cuff(wrist - 1.4, wrist)} fill={CLOTHES_COLORS.white} />}
        {clothes === "shirt" && <path d={cuff(wrist - 2.8, wrist)} fill={cloth} />}
        {over && item}
      </g>
    </g>
  )
}
