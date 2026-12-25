import {
  CLOTHES_COLORS,
  clothesPattern,
  HEADWEAR_COLORS,
  innerTop,
  SKIN_TONES,
  varsitySleeves
} from "@/features/portraits/constants/palette.constants"
import type { BodySize } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type BodyArmProps = {
  portrait: Portrait
  size: BodySize
  side: "left" | "right"
}

const SHORT_SLEEVES: readonly Portrait["clothes"][] = ["tee", "striped", "overalls"]

/** Hangs down. The class and the origin let CSS turn it around the shoulder. */
export function BodyArm({ portrait, size, side }: BodyArmProps) {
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
        : CLOTHES_COLORS[clothesColor]
  const sleeve = (end: number) =>
    `M${x - 2} ${y - 2}Q${x + 3} ${y - 3} ${x + 4.5} ${y + 3}L${x + 5} ${y + end}H${x - 1}Z`
  const cuff = (from: number, to: number) => `M${x - 1} ${y + from}H${x + 5}V${y + to}H${x - 1}Z`
  const wrist = length - 1

  return (
    <g transform={side === "left" ? "scale(-1 1)" : undefined}>
      <g className={`portrait-arm-${side}`} style={{ transformOrigin: `${x}px ${y}px` }}>
        <circle cx={x + 2} cy={y + length} r="3.2" fill={skin} />
        <path d={sleeve(wrist)} fill={short || clothes === "sleeveless" ? skin : cloth} />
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
        {clothes === "suit" && <path d={cuff(wrist - 1.4, wrist)} fill={CLOTHES_COLORS.white} />}
        {clothes === "shirt" && <path d={cuff(wrist - 2.8, wrist)} fill={cloth} />}
      </g>
    </g>
  )
}
