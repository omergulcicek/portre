import { useId } from "react"
import type { CSSProperties } from "react"

import { PortraitBeard } from "@/features/portraits/components/PortraitBeard"
import { PortraitBreath } from "@/features/portraits/components/PortraitBreath"
import { PortraitBrows } from "@/features/portraits/components/PortraitBrows"
import { PortraitClothes } from "@/features/portraits/components/PortraitClothes"
import { PortraitConfetti } from "@/features/portraits/components/PortraitConfetti"
import { PortraitEarbuds } from "@/features/portraits/components/PortraitEarbuds"
import { PortraitEarrings } from "@/features/portraits/components/PortraitEarrings"
import { PortraitEyes } from "@/features/portraits/components/PortraitEyes"
import { PortraitGlasses } from "@/features/portraits/components/PortraitGlasses"
import { PortraitHair } from "@/features/portraits/components/PortraitHair"
import { PortraitHairpin } from "@/features/portraits/components/PortraitHairpin"
import { PortraitHeadphones } from "@/features/portraits/components/PortraitHeadphones"
import { PortraitHeadwear } from "@/features/portraits/components/PortraitHeadwear"
import { PortraitHood } from "@/features/portraits/components/PortraitHood"
import { PortraitMouth } from "@/features/portraits/components/PortraitMouth"
import { PortraitNecklace } from "@/features/portraits/components/PortraitNecklace"
import { HAT_FITS, HAT_LINE } from "@/features/portraits/constants/hat-fit.constants"
import { HOOD_GIVE, HOOD_OPENING } from "@/features/portraits/constants/hood.constants"
import {
  BACKGROUND_COLORS,
  INK,
  SKIN_TONES
} from "@/features/portraits/constants/palette.constants"
import { fitHat } from "@/features/portraits/helpers/fit-hat"
import { isHidden } from "@/features/portraits/helpers/is-hidden"
import { airIn, puff } from "@/features/portraits/helpers/puff"
import { useExpression } from "@/features/portraits/hooks/use-expression"
import { useGaze } from "@/features/portraits/hooks/use-gaze"
import type {
  EffectName,
  ExpressionName,
  LookName,
  Portrait as PortraitData
} from "@/features/portraits/types/portrait.types"

type PortraitProps = {
  portrait: PortraitData
  mood?: ExpressionName
  /** Where the eyes go, instead of following the pointer. */
  look?: LookName
  effect?: EffectName
  /** Blinks and follows the pointer. Leave it off for small previews. */
  animated?: boolean
  /** Without a title the drawing is decorative and hidden from screen readers. */
  title?: string
  className?: string
}

const FACES: Record<PortraitData["face"], string> = {
  round: "C275 244 246 280 200 280C154 280 125 244 125 180",
  oval: "C275 236 240 293 200 293C160 293 125 236 125 180",
  square: "C277 250 270 284 224 284L176 284C130 284 123 250 125 180",
  heart: "C277 226 224 292 200 292C176 292 123 226 125 180"
}

const NOSES: Record<PortraitData["nose"], string> = {
  button: "M192 219Q200 227 208 219",
  long: "M202 196Q190 214 192 222Q198 228 207 223",
  wide: "M184 216Q188 227 200 226Q212 227 216 216"
}

/** Hairlines that come down close to the brows. */
const BROW_ROOM: Partial<Record<PortraitData["hair"] | PortraitData["headwear"], number>> = {
  short: 0.3,
  spiky: 0.4,
  curly: 0.3,
  bob: 0.3,
  afro: 0.2,
  wavy: 0.7,
  extraLong: 0.8,
  sideSwept: 0.4,
  headscarf: 0.5,
  beanie: 0.3,
  cap: 0,
  bonnet: 0.8,
  turban: 0.3,
  fez: 0.3
}

/** Falls in front of the shoulders, where headphones around the neck lie on top of it. */
const HAIR_IN_FRONT: readonly PortraitData["hair"][] = ["braids", "wavy", "extraLong", "sideSwept"]

/** Round styles that already have a shape of their own beside a hat. */
const ROUND_HAIR: readonly PortraitData["hair"][] = ["afro", "curly"]

/** A fez is narrow at its edge: beside it, the hair starts below the corners. */
const FEZ_CLIP = "M0 183L103 147L103 136L297 136L297 147L400 183L400 480L0 480Z"

/** Waves stand out from under a fez, so they need an edge there. */
const FEZ_WAVES = "M103 150Q95 151 91 160M297 150Q305 151 309 160"

export function Portrait({
  portrait,
  mood = "calm",
  look,
  effect,
  animated = false,
  title,
  className
}: PortraitProps) {
  const id = useId()
  const ref = useGaze(animated)
  const expression = useExpression(mood, look, animated)
  const skin = SKIN_TONES[portrait.skin]
  // The headscarf covers the ears and the neck, and the arms of the glasses go under it.
  const covered = portrait.headwear === "headscarf"
  const hooded = portrait.headwear === "hood"
  const hairShown = !isHidden("hair", portrait)
  const oneEar = hairShown && portrait.hair === "sideSwept"
  const hairInFront = hairShown && HAIR_IN_FRONT.includes(portrait.hair)
  const hatFit = HAT_FITS[portrait.hair]
  const underHat = portrait.headwear !== "none" && !hooded
  // Whatever rises above the edge of a hat is inside it.
  const hairClip = underHat || hooded ? `url(#${id}-hat)` : undefined
  const hair = {
    hair: portrait.hair,
    color: portrait.hairColor,
    underHat,
    cheeks: expression.cheeks
  }
  const clothes = {
    // A headscarf covers the top, but not bare shoulders.
    clothes: covered && portrait.clothes === "sleeveless" ? ("tee" as const) : portrait.clothes,
    color: portrait.clothesColor,
    skin: portrait.skin,
    clipId: `${id}-body`
  }
  const hood = {
    color: portrait.headwearColor,
    hair: portrait.hair,
    hairColor: portrait.hairColor,
    cheeks: expression.cheeks
  }
  const earrings = {
    earrings: portrait.earrings,
    color: portrait.accessoryColor,
    oneEar,
    overHair: hairInFront && portrait.hair !== "sideSwept"
  }
  const beard = {
    beard: portrait.beard,
    color: portrait.hairColor,
    face: portrait.face,
    expression
  }
  const headphones = {
    clothes: portrait.clothes,
    overScarf: covered,
    clipId: `${id}-band`
  }
  const headphonesInFront = covered || hooded || hairInFront
  const { cheeks } = expression
  const face = puff(
    `M125 180C125 124 155 92 200 92C245 92 275 124 275 180${FACES[portrait.face]}Z`,
    airIn(portrait.face, cheeks)
  )
  // The blush lies on the cheeks, so it grows and moves out with them.
  const blush = { cy: 230 + 8 * cheeks, rx: 14 + 8 * cheeks, ry: 9 + 10 * cheeks }
  // The hair behind the neck and the face in front of it sway together, around the neck.
  const head = {
    className: `portrait-head${expression.dizzy > 0 ? " portrait-sway" : expression.groove > 0 ? " portrait-groove" : ""}`,
    style: { "--dizzy": expression.dizzy, "--groove": expression.groove } as CSSProperties
  }
  const line = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const }

  return (
    <svg
      ref={ref}
      viewBox="20 14 360 360"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <clipPath id={`${id}-frame`}>
        <rect x="20" y="14" width="360" height="360" rx="80" />
      </clipPath>
      {hooded && (
        <clipPath id={`${id}-hat`}>
          <path d={puff(HOOD_OPENING, expression.cheeks * HOOD_GIVE)} />
        </clipPath>
      )}
      {underHat && (
        <clipPath id={`${id}-hat`}>
          {portrait.headwear === "fez" && !ROUND_HAIR.includes(portrait.hair) ? (
            <path d={fitHat(FEZ_CLIP, hatFit)} />
          ) : (
            <rect y={HAT_LINE - 12} width="400" height="400" />
          )}
        </clipPath>
      )}
      <g clipPath={`url(#${id}-frame)`}>
        <rect width="400" height="400" fill={BACKGROUND_COLORS[portrait.background]} />
        <g className="portrait-character">
          {hooded && (
            <g {...head}>
              <g className="portrait-hair">
                <PortraitHood {...hood} layer="lining" />
              </g>
            </g>
          )}
          {hairShown && !hooded && (
            <g {...head}>
              <g className="portrait-hair">
                <g clipPath={hairClip}>
                  <PortraitHair {...hair} layer="back" />
                </g>
              </g>
            </g>
          )}
          <path d="M168 262V322C176 346 224 346 232 322V262Z" fill={skin.base} {...line} />
          <path d="M172 280Q200 306 228 280V290Q200 322 172 290Z" fill={skin.shade} opacity="0.6" />
          {hooded ? (
            <PortraitHood {...hood} layer="body" />
          ) : (
            <PortraitClothes {...clothes} layer="body" />
          )}
          {!isHidden("necklace", portrait) && (
            <PortraitNecklace portrait={portrait} clipId={`${id}-neck`} />
          )}
          {!hooded && <PortraitClothes {...clothes} layer="collar" />}
          {portrait.headphones === "overEar" && (
            <g className="portrait-headphones">
              <PortraitHeadphones {...headphones} layer="back" />
            </g>
          )}
          <g {...head}>
            {!isHidden("earrings", portrait) && <PortraitEarrings {...earrings} layer="back" />}
            {!covered && !hooded && (
              <g fill={skin.base} {...line}>
                <circle cx="123" cy="202" r="18" />
                <circle cx="277" cy="202" r="18" />
              </g>
            )}
            <clipPath id={`${id}-face`}>
              <path d={face} />
            </clipPath>
            <path d={face} fill={skin.base} />
            <g clipPath={`url(#${id}-face)`}>
              <ellipse
                cx={150 - (covered ? 2 : 6) * cheeks}
                {...blush}
                fill={skin.shade}
                opacity="0.55"
              />
              <ellipse
                cx={250 + (covered ? 2 : 6) * cheeks}
                {...blush}
                fill={skin.shade}
                opacity="0.55"
              />
              <PortraitBeard {...beard} layer="stubble" />
            </g>
            <path d={face} fill="none" {...line} />
            <PortraitBeard {...beard} layer="beard" />
            <PortraitMouth
              expression={expression}
              beard={portrait.beard}
              shade={skin.shade}
              clipId={`${id}-mouth`}
            />
            <PortraitBeard {...beard} layer="mustache" />
            <path
              d={NOSES[portrait.nose]}
              fill="none"
              stroke={INK}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g className="portrait-glasses">
              <PortraitGlasses glasses={portrait.glasses} arms={!covered && !hooded} layer="glow" />
            </g>
            <PortraitEyes
              eyes={portrait.eyes}
              color={portrait.eyeColor}
              expression={expression}
              animated={animated}
              clipId={`${id}-eye`}
            />
            <PortraitBrows
              expression={expression}
              room={Math.min(
                hairShown ? (BROW_ROOM[portrait.hair] ?? 1) : 1,
                BROW_ROOM[portrait.headwear] ?? 1
              )}
            />
            {hairShown && portrait.headwear !== "bonnet" && (
              <g className="portrait-hair">
                <g clipPath={hairClip}>
                  <PortraitHair {...hair} layer="front" />
                </g>
              </g>
            )}
            {!isHidden("earrings", portrait) && <PortraitEarrings {...earrings} layer="front" />}
            <g className="portrait-glasses">
              <PortraitGlasses
                glasses={portrait.glasses}
                arms={!covered && !hooded}
                layer="frame"
              />
            </g>
            <g className={covered ? "portrait-scarf" : "portrait-hair"}>
              {portrait.headwear === "fez" && portrait.hair === "wavy" && (
                <path d={fitHat(FEZ_WAVES, hatFit)} fill="none" {...line} strokeLinecap="round" />
              )}
              {hooded && <PortraitHood {...hood} layer="hood" />}
              <PortraitHeadwear
                headwear={portrait.headwear}
                color={portrait.headwearColor}
                fit={hatFit}
                cheeks={cheeks}
              />
              {!isHidden("hairpin", portrait) && <PortraitHairpin portrait={portrait} />}
            </g>
            {portrait.headphones === "earbuds" && !isHidden("headphones", portrait) && (
              <PortraitEarbuds oneEar={oneEar} />
            )}
          </g>
          {portrait.headphones === "overEar" && headphonesInFront && (
            <g className="portrait-headphones">
              <PortraitHeadphones
                {...headphones}
                layer="front"
                band={covered || portrait.beard !== "full"}
                clipId={`${id}-front-band`}
              />
            </g>
          )}
        </g>
        {effect === "breath" && <PortraitBreath />}
        {effect === "confetti" && <PortraitConfetti />}
      </g>
    </svg>
  )
}
