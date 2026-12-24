import type { CSSProperties } from "react"

import { GUM, INK } from "@/features/portraits/constants/palette.constants"
import { BUBBLE_TIME, BUBBLE_TOP, bubbleRadius } from "@/features/portraits/helpers/bubble"

type PortraitBubbleProps = {
  /** From this size it goes back into the mouth. Without it, the bubble grows. */
  shrinkFrom?: number
}

const OUTLINE = 7

/**
 * The gum bubble. Only CSS changes its size, so growing never renders anything. The outline and the
 * gum are two discs that grow on their own, or the line would be thin while the bubble is small.
 */
export function PortraitBubble({ shrinkFrom }: PortraitBubbleProps) {
  const className = shrinkFrom === undefined ? "portrait-bubble" : "portrait-bubble-shrink"
  const outer = bubbleRadius(1) + OUTLINE / 2
  const inner = bubbleRadius(1) - OUTLINE / 2
  const style = (offset: number) =>
    ({
      "--smallest": (bubbleRadius(0) + offset) / (bubbleRadius(1) + offset),
      "--size": shrinkFrom,
      animationDuration: shrinkFrom === undefined ? `${BUBBLE_TIME}ms` : undefined
    }) as CSSProperties

  return (
    <g transform={`translate(200 ${BUBBLE_TOP})`}>
      <g className="portrait-bubble-tremble">
        <circle className={className} style={style(OUTLINE / 2)} cy={outer} r={outer} fill={INK} />
        <g transform={`translate(0 ${OUTLINE})`}>
          <g className={className} style={style(-OUTLINE / 2)}>
            <circle cy={inner} r={inner} fill={GUM} />
            <path
              d="M-29 38Q-26 21 -11 14"
              fill="none"
              stroke="#fff"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle cx="-29" cy="52" r="4" fill="#fff" />
          </g>
        </g>
      </g>
    </g>
  )
}
