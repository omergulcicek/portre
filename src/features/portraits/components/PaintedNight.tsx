import { TRICK_GROUND } from "@/features/portraits/constants/body.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import { nightStrokes } from "@/features/portraits/helpers/night-strokes"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PaintedNightProps = {
  /** The `data-prop` of each part, from the edge to the head. */
  names: readonly string[]
  height: Portrait["height"]
}

/** The middle of the face on the 400 grid. */
const FACE = 215
const BASE = "#2a5c9e"
const BLUES = ["#183a70", "#225496", "#3470b2", "#2c467c", "#6292c4"]
const EMBERS = ["#d6682e", "#be5432", "#e29646"]

/** The background of his self-portrait: blue strokes with warm dashes, which turn around the head. */
export function PaintedNight({ names, height }: PaintedNightProps) {
  const face = FACE - feetLine(height)
  const parts = nightStrokes({ parts: names.length, colors: BLUES, embers: EMBERS })

  return (
    <g clipPath={`url(#${TRICK_GROUND})`} fill="none" strokeLinecap="round">
      {names.map((name, index) => (
        <g key={name} data-prop={name} opacity="0">
          {/* Under all strokes, or the color of the background would shine through. */}
          {index === 0 && <circle cy={face} r="600" fill={BASE} />}
          <g transform={`translate(0 ${face})`}>
            {parts[index]?.map(({ color, width, d }) => (
              <path key={`${color} ${width}`} d={d} stroke={color} strokeWidth={width} />
            ))}
          </g>
        </g>
      ))}
    </g>
  )
}
