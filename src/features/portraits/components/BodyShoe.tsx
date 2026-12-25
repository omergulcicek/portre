import { BODY_LINE } from "@/features/portraits/constants/body.constants"
import {
  CLOTHES_COLORS,
  INK,
  SHOES_COLORS,
  SKIN_TONES
} from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type BodyShoeProps = {
  portrait: Portrait
  /** From the middle of the body to the outside of the foot. */
  width: number
}

/** The right shoe, on the ground. */
export function BodyShoe({ portrait, width }: BodyShoeProps) {
  const { base, shade } = SHOES_COLORS[portrait.shoesColor]
  const middle = (width + 0.6) / 2
  const rubber = portrait.shoesColor === "white" ? shade : CLOTHES_COLORS.white
  const thin = { fill: "none", strokeWidth: 0.9 }

  switch (portrait.shoes) {
    case "sandals":
      return (
        <>
          <path
            d={`M0.9 -1.2V-3Q0.9 -4.6 2.6 -4.6H${width - 2}Q${width - 0.3} -4.6 ${width - 0.3} -3V-1.2Z`}
            fill={SKIN_TONES[portrait.skin].base}
          />
          <path
            d={`M0.9 -2.6L${middle} -4.6L${width - 0.3} -2.6`}
            {...BODY_LINE}
            fill="none"
            strokeWidth="2.7"
          />
          <path
            d={`M0.9 -2.6L${middle} -4.6L${width - 0.3} -2.6`}
            fill="none"
            stroke={base}
            strokeWidth="1.3"
          />
          <rect x="0.6" y="-1.6" width={width - 0.6} height="1.6" rx="0.7" fill={shade} />
        </>
      )
    case "classic":
      return (
        <>
          <path
            d={`M0.6 -1.1V-2.8Q0.6 -5.2 3 -5.2H${width - 2.4}Q${width} -5.2 ${width} -2.8V-1.1Z`}
            fill={base}
          />
          <path d={`M2.4 -3Q${middle} -4.4 ${width - 1.8} -3`} {...thin} stroke={shade} />
          <rect x="0.4" y="-1.4" width={width - 0.2} height="1.4" rx="0.6" fill={INK} />
        </>
      )
    case "sneakers":
      return (
        <>
          <path
            d={`M0.6 -1.6V-4.2Q0.6 -6 2.4 -6H${width - 1.8}Q${width} -6 ${width} -4.2V-1.6Z`}
            fill={base}
          />
          <path
            d={`M${middle - 1.5} -4.6H${middle + 1.5}M${middle - 1.5} -3.1H${middle + 1.5}`}
            {...thin}
          />
          <rect x="0.3" y="-1.9" width={width} height="1.9" rx="0.9" fill={rubber} />
        </>
      )
    case "highTops":
      return (
        <>
          <path d={`M0.8 -1.6V-10.5H${width - 0.6}V-4.6L${width} -3.4V-1.6Z`} fill={base} />
          <path
            d={`M${middle - 1.6} -8.9H${middle + 1.6}M${middle - 1.6} -7H${middle + 1.6}`}
            {...thin}
            stroke={rubber}
            strokeWidth="1.1"
          />
          <path
            d={`M1.2 -1.6V-2.6Q1.2 -5 3.4 -5H${width - 2.6}Q${width - 0.4} -5 ${width - 0.4} -2.6V-1.6Z`}
            fill={rubber}
            strokeWidth="1.2"
          />
          <rect x="0.3" y="-1.9" width={width} height="1.9" rx="0.7" fill={rubber} />
        </>
      )
    case "boots":
      return (
        <>
          <path d={`M0.8 -1.4V-10.5H${width - 0.6}V-4.4L${width + 0.3} -2.6V-1.4Z`} fill={base} />
          <path d={`M0.8 -10.5H${width - 0.6}V-8.4H0.8Z`} fill={shade} />
          <path
            d={`M${middle - 1.4} -6.2H${middle + 1.4}M${middle - 1.4} -4.2H${middle + 1.4}`}
            {...thin}
            stroke={shade}
          />
          <rect x="0.4" y="-1.8" width={width + 0.2} height="1.8" rx="0.7" fill={INK} />
        </>
      )
  }
}
