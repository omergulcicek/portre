import { useId } from "react"

import { GhostSheet } from "@/features/portraits/components/GhostSheet"
import type { PortraitProps } from "@/features/portraits/components/Portrait"
import { PortraitBrows } from "@/features/portraits/components/PortraitBrows"
import { PortraitConfetti } from "@/features/portraits/components/PortraitConfetti"
import { PortraitEyes } from "@/features/portraits/components/PortraitEyes"
import { PortraitHem } from "@/features/portraits/components/PortraitHem"
import { PortraitMouth } from "@/features/portraits/components/PortraitMouth"
import {
  BACKGROUND_COLORS,
  BRAND_BLUE,
  HEADWEAR_COLORS,
  INK,
  SKIN_TONES
} from "@/features/portraits/constants/palette.constants"
import { groundOf, openEdge, viewOf } from "@/features/portraits/helpers/frame-edge"
import { pickFrame } from "@/features/portraits/helpers/pick-frame"
import { useExpression } from "@/features/portraits/hooks/use-expression"
import { useFrame } from "@/features/portraits/hooks/use-frame"
import { useGaze } from "@/features/portraits/hooks/use-gaze"

/** Its hem is below every frame. The paths have the same commands as the ones of `WHOLE`. */
const SHORT = {
  sheet:
    "M58 420C70 360 88 330 96 250C98 130 140 74 200 74C260 74 302 130 304 250C312 330 330 360 342 420C326 446 306 446 290 426C274 448 254 448 238 426C222 448 178 448 162 426C146 448 126 448 110 426C94 446 74 446 58 420Z",
  shadow:
    "M262 112C292 150 298 200 300 250C308 330 326 360 338 420C326 440 314 440 300 420C286 340 292 220 262 112Z",
  folds:
    "M118 300C116 336 106 360 98 384M150 318C150 344 146 362 142 384M256 322C258 346 262 362 266 384"
}

/** With its whole hem, for a full body. It ends well above the ground, because a ghost floats. */
const WHOLE = {
  sheet:
    "M70 430C78 370 92 320 96 250C98 130 140 74 200 74C260 74 302 130 304 250C308 320 322 370 330 430C314 456 296 456 282 436C268 458 248 458 234 436C220 458 180 458 166 436C152 458 132 458 118 436C104 456 86 456 70 430Z",
  shadow:
    "M262 112C292 150 298 200 300 250C304 322 318 372 326 430C312 452 298 454 284 436C292 340 294 230 262 112Z",
  folds:
    "M118 300C116 340 110 380 102 408M150 318C150 350 148 384 144 412M256 322C258 352 262 386 266 412"
}

/** The sheet changes its own shape, so nothing has to be fitted. */
const SAME = { scaleX: 1, scaleY: 1, y: 0 }

export type PortraitGhostProps = Omit<PortraitProps, "portrait"> & {
  /** The happy one of Portre itself, on blue. */
  brand?: boolean
}

/** Somebody under a bed sheet, for a code that nobody has. It takes everything a Portrait takes. */
export function PortraitGhost({
  brand = false,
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
  title,
  className
}: PortraitGhostProps) {
  const id = useId()
  const ground = pickFrame(frame, fullBody, "medium")
  const open = ground.open > 0
  const ref = useGaze(animated && followPointer)
  const move = useFrame(ref, ground, SAME, animated)
  const expression = useExpression(mood === "calm" && !brand ? "sheepish" : mood, look, animated)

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
      {/* The two groups are explained in Portrait.tsx. */}
      <g clipPath={bare ? undefined : `url(#${id}-frame)`}>
        <g opacity={0.999}>
          {!bare && (
            <rect
              className="portrait-ground"
              {...groundOf(ground)}
              fill={brand ? BRAND_BLUE : BACKGROUND_COLORS.turquoise}
            />
          )}
          <g
            className="portrait-drop"
            transform={ground.drop ? `translate(0 ${ground.drop})` : undefined}
          >
            {(fullBody || move === "body") && (
              <ellipse cx="200" cy="535" rx="78" ry="10" fill={INK} opacity="0.14" />
            )}
            {/* Around the character, because a jump moves that one. */}
            <g className={animated ? "portrait-float" : undefined}>
              <g
                className="portrait-character"
                style={fullBody ? { transformOrigin: "200px 440px" } : undefined}
              >
                <GhostSheet bust={SHORT} body={WHOLE} fullBody={fullBody} />
                <g className="portrait-head">
                  <g fill={SKIN_TONES.peach.shade} opacity="0.4">
                    <ellipse cx="142" cy="236" rx="15" ry="9" />
                    <ellipse cx="258" cy="236" rx="15" ry="9" />
                  </g>
                  <PortraitMouth
                    expression={expression}
                    beard="none"
                    shade={HEADWEAR_COLORS.white.shade}
                    clipId={`${id}-mouth`}
                  />
                  <PortraitEyes
                    eyes="round"
                    color="brown"
                    expression={expression}
                    animated={animated}
                    blink={blink}
                    clipId={`${id}-eye`}
                  />
                  <PortraitBrows expression={expression} room={1} />
                </g>
              </g>
            </g>
          </g>
          {hem && !bare && !fullBody && !move && (
            <PortraitHem frame={ground} gradientId={`${id}-hem`} />
          )}
          {/* Holding the ghost blows no bubble, so these are all of its effects. */}
          {effect?.name === "confetti" && <PortraitConfetti />}
        </g>
      </g>
    </svg>
  )
}
