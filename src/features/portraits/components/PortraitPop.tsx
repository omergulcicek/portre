import type { CSSProperties } from "react"

import { GUM, INK } from "@/features/portraits/constants/palette.constants"
import { BUBBLE_TOP, bubbleRadius } from "@/features/portraits/helpers/bubble"

type PortraitPopProps = {
  /** How big the bubble was, from 0 to 1. */
  size: number
}

/** None goes straight up, where it would cross the mouth. */
const RAYS = Array.from({ length: 9 }, (_, index) => ((index * 40 - 70) * Math.PI) / 180)

/** Where each piece of gum flies, as an angle in degrees, and how much it turns. */
const PIECES = [
  { angle: 205, turn: -130 },
  { angle: 255, turn: 110 },
  { angle: 310, turn: -90 },
  { angle: 350, turn: 140 },
  { angle: 50, turn: -120 },
  { angle: 130, turn: 100 }
] as const

const PIECE = "M-8 1C-9 -7 0 -9 5 -6C11 -3 9 6 3 6C-1 6 -2 9 -5 7C-7 6 -8 4 -8 1Z"

/** What is left of a gum bubble: short lines where its edge was, and a few pieces of gum. */
export function PortraitPop({ size }: PortraitPopProps) {
  const radius = bubbleRadius(size)
  const line = 10 + 8 * size
  const point = (angle: number, distance: number) =>
    `${(Math.cos(angle) * distance).toFixed(1)} ${(Math.sin(angle) * distance).toFixed(1)}`

  return (
    <g transform={`translate(200 ${BUBBLE_TOP + radius})`}>
      <path
        className="portrait-pop"
        d={RAYS.map((ray) => `M${point(ray, radius)}L${point(ray, radius + line)}`).join("")}
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
      />
      {PIECES.map(({ angle, turn }) => {
        const x = Math.cos((angle * Math.PI) / 180) * radius
        const y = Math.sin((angle * Math.PI) / 180) * radius
        const style = {
          "--x": `${(x * 0.9).toFixed(1)}px`,
          "--y": `${(y * 0.7 - 6).toFixed(1)}px`,
          "--turn": `${turn}deg`,
          animationDuration: "620ms",
          // Skips the fade-in: the pieces are there at once.
          animationDelay: "-70ms"
        } as CSSProperties
        return (
          <g
            key={angle}
            transform={`translate(${(x * 0.6).toFixed(1)} ${(y * 0.6).toFixed(1)}) scale(${0.7 + 0.5 * size})`}
          >
            <path
              className="portrait-confetti"
              style={style}
              d={PIECE}
              fill={GUM}
              stroke={INK}
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </g>
        )
      })}
    </g>
  )
}
