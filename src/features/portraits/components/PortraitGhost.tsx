import { useId } from "react"

import type { PortraitProps } from "@/features/portraits/components/Portrait"
import { PortraitBrows } from "@/features/portraits/components/PortraitBrows"
import { PortraitConfetti } from "@/features/portraits/components/PortraitConfetti"
import { PortraitEyes } from "@/features/portraits/components/PortraitEyes"
import { PortraitHem } from "@/features/portraits/components/PortraitHem"
import { PortraitMouth } from "@/features/portraits/components/PortraitMouth"
import {
  BACKGROUND_COLORS,
  HEADWEAR_COLORS,
  INK,
  SKIN_TONES
} from "@/features/portraits/constants/palette.constants"
import { openEdge } from "@/features/portraits/helpers/frame-edge"
import { useExpression } from "@/features/portraits/hooks/use-expression"
import { useFrame } from "@/features/portraits/hooks/use-frame"
import { useGaze } from "@/features/portraits/hooks/use-gaze"

const SHEET =
  "M58 420C70 360 88 330 96 250C98 130 140 74 200 74C260 74 302 130 304 250C312 330 330 360 342 420Z"
const SHADOW =
  "M262 112C292 150 298 200 300 250C308 330 326 360 338 420H300C286 340 292 220 262 112Z"
const FOLDS =
  "M118 300C116 336 106 360 98 384M150 318C150 344 146 362 142 384M256 322C258 346 262 362 266 384"

const { base, shade } = HEADWEAR_COLORS.white

/** Somebody under a bed sheet, for a code that nobody has. It takes everything a Portrait takes. */
export function PortraitGhost({
  mood = "calm",
  look,
  effect,
  animated = false,
  blink = true,
  followPointer = true,
  frame = "closed",
  hem = false,
  title,
  className
}: Omit<PortraitProps, "portrait" | "bare">) {
  const id = useId()
  const ground = useFrame(frame, animated)
  const { viewX, viewY, viewWidth, viewHeight, x, y, width, height, radius } = ground
  const open = ground.open > 0
  const ref = useGaze(animated && followPointer)
  const expression = useExpression(mood === "calm" ? "sheepish" : mood, look, animated)

  return (
    <svg
      ref={ref}
      viewBox={`${viewX} ${viewY} ${viewWidth} ${viewHeight}`}
      overflow={open ? "visible" : undefined}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <clipPath id={`${id}-frame`}>
        {open ? (
          <path d={openEdge(ground)} />
        ) : (
          <rect x={x} y={y} width={width} height={height} rx={radius} />
        )}
      </clipPath>
      {/* The two groups are explained in Portrait.tsx. */}
      <g clipPath={`url(#${id}-frame)`}>
        <g opacity={0.999}>
          <rect
            {...(open ? { x, y, width, height, rx: radius } : { width: 400, height: 400 })}
            fill={BACKGROUND_COLORS.turquoise}
          />
          {/* Around the character, because a jump moves that one. */}
          <g className={animated ? "portrait-float" : undefined}>
            <g className="portrait-character">
              <path d={SHEET} fill={base} />
              <path d={SHADOW} fill={shade} opacity="0.45" />
              <path d={FOLDS} fill="none" stroke={shade} strokeWidth="5" strokeLinecap="round" />
              <path d={SHEET} fill="none" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
              <g className="portrait-head">
                <g fill={SKIN_TONES.peach.shade} opacity="0.4">
                  <ellipse cx="142" cy="236" rx="15" ry="9" />
                  <ellipse cx="258" cy="236" rx="15" ry="9" />
                </g>
                <PortraitMouth
                  expression={expression}
                  beard="none"
                  shade={shade}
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
          {hem && <PortraitHem frame={ground} gradientId={`${id}-hem`} />}
          {/* Holding the ghost blows no bubble, so these are all of its effects. */}
          {effect?.name === "confetti" && <PortraitConfetti />}
        </g>
      </g>
    </svg>
  )
}
