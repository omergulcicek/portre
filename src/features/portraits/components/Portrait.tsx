import { useId } from "react"
import type { CSSProperties, ReactNode } from "react"

import { Morph } from "@/features/portraits/components/Morph"
import { PortraitBeard } from "@/features/portraits/components/PortraitBeard"
import { PortraitBody } from "@/features/portraits/components/PortraitBody"
import { PortraitBrows } from "@/features/portraits/components/PortraitBrows"
import { PortraitCloak } from "@/features/portraits/components/PortraitCloak"
import { PortraitClothes } from "@/features/portraits/components/PortraitClothes"
import { PortraitEarbuds } from "@/features/portraits/components/PortraitEarbuds"
import { PortraitEarrings } from "@/features/portraits/components/PortraitEarrings"
import { PortraitEffect } from "@/features/portraits/components/PortraitEffect"
import { PortraitEyes } from "@/features/portraits/components/PortraitEyes"
import { PortraitEyeShadow } from "@/features/portraits/components/PortraitEyeShadow"
import { PortraitGlasses } from "@/features/portraits/components/PortraitGlasses"
import { PortraitHair } from "@/features/portraits/components/PortraitHair"
import { PortraitHairpin } from "@/features/portraits/components/PortraitHairpin"
import { PortraitHeadphones } from "@/features/portraits/components/PortraitHeadphones"
import { PortraitHeadwear } from "@/features/portraits/components/PortraitHeadwear"
import { PortraitHem } from "@/features/portraits/components/PortraitHem"
import { PortraitHood } from "@/features/portraits/components/PortraitHood"
import { PortraitMouth } from "@/features/portraits/components/PortraitMouth"
import { PortraitNecklace } from "@/features/portraits/components/PortraitNecklace"
import {
  BODY_LINE,
  BODY_SCALE,
  TRICK_CHARACTER,
  TRICK_GROUND
} from "@/features/portraits/constants/body.constants"
import type { FRAMES } from "@/features/portraits/constants/frames.constants"
import {
  HAIR_CUT,
  HAIR_CUTS,
  HAT_FITS,
  HAT_LINE,
  HAT_SCALES
} from "@/features/portraits/constants/hat-fit.constants"
import type { Holding } from "@/features/portraits/constants/held.constants"
import { HOOD_GIVE, HOOD_OPENING } from "@/features/portraits/constants/hood.constants"
import {
  BACKGROUND_COLORS,
  CLOTHES_COLORS,
  HEADWEAR_COLORS,
  INK,
  SKIN_TONES,
  STAGE
} from "@/features/portraits/constants/palette.constants"
import { bodyFit } from "@/features/portraits/helpers/body-fit"
import { bodyOutline, BUST_OUTLINE } from "@/features/portraits/helpers/body-outline"
import { feetLine } from "@/features/portraits/helpers/body-size"
import { fitHat } from "@/features/portraits/helpers/fit-hat"
import { groundOf, openEdge, viewOf } from "@/features/portraits/helpers/frame-edge"
import { hasWhiteHem } from "@/features/portraits/helpers/has-white-hem"
import { isHidden } from "@/features/portraits/helpers/is-hidden"
import { pickFrame } from "@/features/portraits/helpers/pick-frame"
import { airIn, puff } from "@/features/portraits/helpers/puff"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import { useExpression } from "@/features/portraits/hooks/use-expression"
import { useFrame } from "@/features/portraits/hooks/use-frame"
import { useGaze } from "@/features/portraits/hooks/use-gaze"
import type {
  Effect,
  ExpressionName,
  LookName,
  Portrait as PortraitData
} from "@/features/portraits/types/portrait.types"

export type PortraitProps = {
  portrait: PortraitData
  mood?: ExpressionName
  /** Where the eyes go, instead of following the pointer. */
  look?: LookName
  effect?: Effect
  /** Blinks and follows the pointer. Leave it off for small previews. */
  animated?: boolean
  /** Together with `animated`: each can be turned off on its own. */
  blink?: boolean
  followPointer?: boolean
  /** `closed` cuts the character at the square, the others let the hair out of a wider background. */
  frame?: keyof typeof FRAMES
  /** A thin line under white clothes, or they run into a white page. */
  hem?: boolean
  /** Only the character, without the colored square behind it. */
  bare?: boolean
  /** From head to toe, in a high frame. `hem` does nothing then. */
  fullBody?: boolean
  /** The full body stands in the square of a bust, which keeps its size on the page. `half` has no legs. */
  square?: boolean | "half"
  /** What a trick needs around it, `overBody` only for a full body. The feet are at 0,0, in the same units. */
  props?: {
    front?: ReactNode
    behind?: ReactNode
    onHead?: ReactNode
    overBody?: ReactNode
    overHair?: ReactNode
  }
  /** Only for a full body: a ready-made portrait has something in its hands, a trick can change it. */
  holding?: Holding
  /** The hat is still there, but it no longer presses the hair down. */
  hatOff?: boolean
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

/** Narrower, or it would touch the eyes above a thick mustache. */
const WIDE_OVER_MUSTACHE = "M187 209Q190 219 200 218Q210 219 213 209"

/** A thick mustache starts right below the nose, and their lines would run together. */
const BUSHY: readonly PortraitData["beard"][] = ["mustache", "crescent", "full"]

/** How far a nose slides down under glasses, out of the lines of the frame. */
const NOSE_ROOM: Partial<Record<PortraitData["glasses"], number>> = {
  round: 3,
  square: 7,
  tinted: 3,
  aviator: 5,
  sun: 7
}

/** Hairlines that come down close to the brows. */
const BROW_ROOM: Partial<Record<PortraitData["hair"] | PortraitData["headwear"], number>> = {
  short: 0.3,
  spiky: 0.4,
  bob: 0.3,
  afro: 0.2,
  wavy: 0.7,
  extraLong: 0.8,
  sideSwept: 0.4,
  sideBraid: 0.4,
  headscarf: 0.5,
  beanie: 0.3,
  cap: 0,
  flatCap: 0,
  bucket: 0,
  fedora: 0,
  straw: 0,
  pirate: 0,
  horned: 0,
  dwarven: 0,
  wizard: 0,
  starry: 0,
  bonnet: 0.8,
  turban: 0.3,
  fez: 0.3
}

/** Falls in front of the shoulders, where headphones around the neck lie on top of it. */
const HAIR_IN_FRONT: readonly PortraitData["hair"][] = [
  "curly",
  "braids",
  "wavy",
  "extraLong",
  "sideSwept",
  "sideBraid"
]

/** All of it falls on one side, over the ear there. */
const ONE_SIDED: readonly PortraitData["hair"][] = ["sideSwept", "sideBraid"]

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
  blink = true,
  followPointer = true,
  frame = "closed",
  hem = false,
  bare = false,
  fullBody = false,
  square = false,
  props,
  holding,
  hatOff = false,
  title,
  className
}: PortraitProps) {
  const id = useId()
  const ground = pickFrame(
    frame,
    fullBody && square ? (square === "half" ? "halfSquare" : "square") : fullBody,
    portrait.height
  )
  const open = ground.open > 0
  const ref = useGaze(animated && followPointer)
  const move = useFrame(ref, ground, bodyFit(portrait), animated)
  const mimic = useExpression(mood, look, animated, portrait.mouth)
  const moving = move === "body"
  // A trick may go a little over the lower edge of the stage.
  const loose = fullBody && (frame === "open" || (square && open)) && !move
  const { character } = portrait
  const wardrobe = getWardrobe()
  const hands = holding ?? (character && wardrobe?.holding[character])
  const trait = character && wardrobe?.traits[character]
  const expression = trait?.mimic?.(mimic) ?? mimic
  const hatTilt = trait?.hatTilt
    ? `rotate(${trait.hatTilt} 200 ${HAT_LINE}) translate(0 10)`
    : undefined
  const skin = SKIN_TONES[portrait.skin]
  // The headscarf covers the ears and the neck, and the arms of the glasses go under it.
  const covered = portrait.headwear === "headscarf"
  const hooded = portrait.headwear === "hood"
  const hairShown = !isHidden("hair", portrait)
  const oneEar = hairShown && ONE_SIDED.includes(portrait.hair)
  const hairInFront = hairShown && HAIR_IN_FRONT.includes(portrait.hair)
  const hatFit = HAT_FITS[portrait.hair]
  const underHat = portrait.headwear !== "none" && !hooded && !hatOff
  // Whatever rises above the edge of a hat is inside it.
  const hairClip = underHat || hooded ? `url(#${id}-hat)` : undefined
  const arch = HAIR_CUTS[portrait.headwear]
  const hairCut = arch ? HAT_LINE + (arch - HAT_LINE) * HAT_SCALES[hatFit].height : HAIR_CUT
  const hair = {
    hair: portrait.hair,
    color: portrait.hairColor,
    underHat,
    hatOff: hatOff && portrait.headwear !== "none",
    cheeks: expression.cheeks
  }
  const clothes = {
    // A headscarf covers the top, but not bare shoulders.
    clothes: covered && portrait.clothes === "sleeveless" ? ("tee" as const) : portrait.clothes,
    color: portrait.clothesColor,
    skin: portrait.skin,
    cloth: trait?.cloth && `url(#${id}-cloth)`,
    beard: portrait.beard,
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
    overHair: hairInFront && !oneEar
  }
  const beard = {
    beard: portrait.beard,
    color: portrait.hairColor,
    face: portrait.face,
    expression,
    ownMustache: trait?.mustache,
    tucked: covered || hooded
  }
  const headphones = {
    clothes: portrait.clothes,
    overScarf: covered,
    fullBody,
    clipId: `${id}-band`
  }
  // It turns from the one of a bust into the one of a body, so nothing has to be swapped halfway.
  const chest =
    moving &&
    !hooded &&
    wardrobe?.chest({ clothes: clothes.clothes, size: portrait, fullBody, moving, skin: skin.base })
  const bushy = BUSHY.includes(portrait.beard)
  const wideOver = bushy && portrait.nose === "wide"
  const noseMove = wideOver
    ? undefined
    : bushy
      ? -7
      : portrait.beard === "short"
        ? -3
        : portrait.beard === "none" || portrait.beard === "goatee"
          ? NOSE_ROOM[portrait.glasses]
          : undefined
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
  const cloth = hooded
    ? HEADWEAR_COLORS[portrait.headwearColor].base
    : trait?.cloth
      ? `url(#${id}-cloth)`
      : portrait.clothes === "stage"
        ? STAGE.sleeve
        : CLOTHES_COLORS[portrait.clothesColor]
  const bodyLines = bodyOutline(portrait)
  const outline = (name: keyof typeof BUST_OUTLINE) => ({
    bust: BUST_OUTLINE[name],
    body: bodyLines[name],
    fullBody
  })

  return (
    <svg
      ref={ref}
      viewBox={viewOf(ground)}
      overflow={open || (fullBody && bare) ? "visible" : undefined}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {!bare && (
        <clipPath id={`${id}-frame`}>
          <path className="portrait-edge" d={openEdge(ground)} />
        </clipPath>
      )}
      {trait?.cloth?.({ id: `${id}-cloth`, scale: 1 })}
      {trait?.cloth?.({ id: `${id}-body-cloth`, scale: 1 / BODY_SCALE })}
      {hooded && (
        <clipPath id={`${id}-hat`}>
          <path d={puff(HOOD_OPENING, expression.cheeks * HOOD_GIVE)} />
        </clipPath>
      )}
      {underHat && (
        <clipPath id={`${id}-hat`}>
          {portrait.headwear === "fez" && portrait.hair !== "afro" ? (
            <path d={fitHat(FEZ_CLIP, hatFit)} />
          ) : (
            <rect y={hairCut} width="400" height="400" />
          )}
        </clipPath>
      )}
      {/* The opacity makes the browser draw everything first and cut it once. Cut shape by shape, the
          background shines through as a pale line where dark clothes meet the edge. It needs a group
          of its own, or Safari still cuts shape by shape. */}
      <g clipPath={bare || loose ? undefined : `url(#${id}-frame)`}>
        <g opacity={bare ? undefined : 0.999}>
          {!bare && (
            <rect
              className="portrait-ground"
              {...groundOf(ground)}
              fill={BACKGROUND_COLORS[portrait.background]}
            />
          )}
          <g
            className="portrait-drop"
            transform={ground.drop ? `translate(0 ${ground.drop})` : undefined}
          >
            <g
              className={fullBody ? "portrait-scene" : undefined}
              style={
                fullBody ? { transformOrigin: `200px ${feetLine(portrait.height)}px` } : undefined
              }
            >
              {props?.behind && (
                <>
                  <clipPath id={TRICK_GROUND}>
                    {/* The character moves down to the ground, and the background does not. */}
                    <rect
                      {...groundOf(ground)}
                      transform={`translate(-200 ${-ground.drop - feetLine(portrait.height)})`}
                    />
                  </clipPath>
                  <g transform={`translate(200 ${feetLine(portrait.height)})`}>{props.behind}</g>
                </>
              )}
              <g
                className="portrait-character"
                // A trick can draw it once more next to itself.
                id={props ? TRICK_CHARACTER : undefined}
                style={
                  fullBody ? { transformOrigin: `200px ${feetLine(portrait.height)}px` } : undefined
                }
              >
                {hooded && (
                  <g {...head}>
                    <g className="portrait-hair">
                      <PortraitHood {...hood} layer="lining" />
                    </g>
                  </g>
                )}
                {hairShown && !hooded && !trait?.ownHair && (
                  <g {...head}>
                    <g className="portrait-hair">
                      <g clipPath={hairClip}>
                        <PortraitHair {...hair} layer="back" />
                      </g>
                    </g>
                  </g>
                )}
                {/* Wider than the outline of the clothes, which cuts the rest of the body on the way. */}
                {moving && (
                  <g className="portrait-behind">
                    <g
                      {...BODY_LINE}
                      transform={`translate(200 ${feetLine(portrait.height)}) scale(${BODY_SCALE})`}
                    >
                      <g className="portrait-cloak">
                        <PortraitCloak portrait={portrait} />
                      </g>
                    </g>
                  </g>
                )}
                {(!fullBody || moving) && (
                  <>
                    <path
                      d="M168 262V322C176 346 224 346 232 322V262Z"
                      fill={skin.base}
                      {...line}
                    />
                    <path
                      d="M172 280Q200 306 228 280V290Q200 322 172 290Z"
                      fill={skin.shade}
                      opacity="0.6"
                    />
                  </>
                )}
                {moving && (
                  <>
                    <clipPath id={`${id}-outline`}>
                      <Morph {...outline("legs")} />
                      <rect className="portrait-uncut" x="-600" y="-600" width="0" height="1600" />
                    </clipPath>
                    <Morph {...outline("shape")} fill={cloth} {...line} />
                  </>
                )}
                {(fullBody || moving) && (
                  <g clipPath={moving ? `url(#${id}-outline)` : undefined}>
                    <g className={chest ? "portrait-whole portrait-dressed" : "portrait-whole"}>
                      <PortraitBody
                        portrait={{ ...portrait, clothes: clothes.clothes }}
                        clipId={`${id}-suit`}
                        holding={hands}
                        cloth={trait?.cloth && `url(#${id}-body-cloth)`}
                        cloakless={moving}
                      />
                      {!isHidden("necklace", portrait) && (
                        // The shoulders are higher than the ones of the bust.
                        <g transform="translate(0 -17)">
                          <PortraitNecklace portrait={portrait} clipId={`${id}-chain`} />
                        </g>
                      )}
                      {props?.overBody}
                    </g>
                  </g>
                )}
                {chest}
                {/* On top of the body, and turns into it on the way, see draw-frame.ts. */}
                {(!fullBody || moving) && (
                  <g className="portrait-bust">
                    {hooded ? (
                      <PortraitHood {...hood} layer="body" />
                    ) : chest ? null : (
                      <PortraitClothes {...clothes} layer="body" />
                    )}
                    {!isHidden("necklace", portrait) && (
                      <PortraitNecklace portrait={portrait} clipId={`${id}-neck`} />
                    )}
                    {!hooded && <PortraitClothes {...clothes} layer="collar" />}
                  </g>
                )}
                {moving && !chest && (
                  <g className="portrait-outline">
                    <Morph {...outline("sides")} fill="none" {...line} />
                  </g>
                )}
                {portrait.headphones === "overEar" && (
                  <g className="portrait-headphones">
                    <g transform={fullBody ? "translate(0 -12)" : undefined}>
                      <PortraitHeadphones {...headphones} layer="back" />
                    </g>
                  </g>
                )}
                <g {...head}>
                  {!isHidden("earrings", portrait) && (
                    <PortraitEarrings {...earrings} layer="back" />
                  )}
                  {!covered && !hooded && !trait?.ears && (
                    <g fill={skin.base} {...line}>
                      <circle cx="123" cy="202" r="18" />
                      <circle cx="277" cy="202" r="18" />
                    </g>
                  )}
                  {/* Behind the face: the rest of the bud is inside the ear. */}
                  {portrait.headphones === "earbuds" && !isHidden("headphones", portrait) && (
                    <PortraitEarbuds oneEar={oneEar} />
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
                      opacity={trait?.strongBrows ? 0.2 : 0.55}
                    />
                    <ellipse
                      cx={250 + (covered ? 2 : 6) * cheeks}
                      {...blush}
                      fill={skin.shade}
                      opacity={trait?.strongBrows ? 0.2 : 0.55}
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
                    lips={trait?.lips}
                  />
                  <PortraitBeard {...beard} layer="mustache" />
                  <path
                    d={wideOver ? WIDE_OVER_MUSTACHE : NOSES[portrait.nose]}
                    transform={noseMove ? `translate(0 ${noseMove})` : undefined}
                    fill="none"
                    stroke={INK}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <g className="portrait-glasses">
                    <PortraitGlasses
                      glasses={portrait.glasses}
                      arms={!covered && !hooded}
                      layer="glow"
                    />
                  </g>
                  {trait?.eyeShadow && (
                    <PortraitEyeShadow expression={expression} colors={trait.eyeShadow} />
                  )}
                  <PortraitEyes
                    eyes={portrait.eyes}
                    color={portrait.eyeColor}
                    expression={expression}
                    animated={animated}
                    blink={blink}
                    clipId={`${id}-eye`}
                  />
                  <PortraitBrows
                    expression={expression}
                    joined={trait?.joinedBrows}
                    strong={trait?.strongBrows}
                    room={Math.min(
                      hairShown ? (BROW_ROOM[portrait.hair] ?? 1) : 1,
                      BROW_ROOM[portrait.headwear] ?? 1
                    )}
                  />
                  {/* Under the hair, which hides where it starts. */}
                  {trait?.forehead}
                  {hairShown && portrait.headwear !== "bonnet" && (
                    <g className="portrait-hair">
                      <g clipPath={hairClip}>
                        {trait?.ownHair ?? <PortraitHair {...hair} layer="front" />}
                        {trait?.hair}
                      </g>
                    </g>
                  )}
                  {trait?.ears && (
                    <g {...line} strokeLinecap="round">
                      {trait.ears(skin)}
                    </g>
                  )}
                  {!isHidden("earrings", portrait) && (
                    <PortraitEarrings {...earrings} layer="front" />
                  )}
                  <g className="portrait-glasses">
                    <PortraitGlasses
                      glasses={portrait.glasses}
                      arms={!covered && !hooded}
                      layer="frame"
                    />
                  </g>
                  <g className={covered ? "portrait-scarf" : "portrait-hair"}>
                    {portrait.headwear === "fez" && portrait.hair === "wavy" && (
                      <path
                        d={fitHat(FEZ_WAVES, hatFit)}
                        fill="none"
                        {...line}
                        strokeLinecap="round"
                      />
                    )}
                    {hooded && <PortraitHood {...hood} layer="hood" />}
                    {props?.onHead && <g transform="translate(200 100)">{props.onHead}</g>}
                    <g className="portrait-hat">
                      <g transform={hatTilt}>
                        {trait?.hat ?? (
                          <PortraitHeadwear
                            headwear={portrait.headwear}
                            color={portrait.headwearColor}
                            fit={hatFit}
                            cheeks={cheeks}
                          />
                        )}
                      </g>
                    </g>
                    {!isHidden("hairpin", portrait) && <PortraitHairpin portrait={portrait} />}
                  </g>
                </g>
                {portrait.headphones === "overEar" && headphonesInFront && (
                  <g className="portrait-headphones">
                    <g transform={fullBody ? "translate(0 -12)" : undefined}>
                      <PortraitHeadphones
                        {...headphones}
                        layer="front"
                        // Without a neck, the band of a full body stays behind the hood or the hair.
                        band={
                          covered ||
                          (portrait.beard !== "full" && portrait.beard !== "long" && !fullBody)
                        }
                        clipId={`${id}-front-band`}
                      />
                    </g>
                  </g>
                )}
                {(fullBody || moving) && hands && (
                  <g className="portrait-in-front">
                    {wardrobe?.inFront({ portrait, holding: hands })}
                  </g>
                )}
                {props?.overHair}
              </g>
              {props?.front && (
                <g transform={`translate(200 ${feetLine(portrait.height)})`}>{props.front}</g>
              )}
            </g>
            <PortraitEffect effect={effect} />
          </g>
          {hem && !bare && !fullBody && !move && hasWhiteHem(portrait) && (
            <PortraitHem frame={ground} gradientId={`${id}-hem`} />
          )}
        </g>
      </g>
    </svg>
  )
}
