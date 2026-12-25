import type { CSSProperties } from "react"

import type { Expression } from "@/features/portraits/constants/expressions.constants"
import { EYE_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitEyesProps = {
  eyes: Portrait["eyes"]
  color: Portrait["eyeColor"]
  expression: Expression
  animated: boolean
  blink: boolean
  clipId: string
}

const OPEN_HEIGHT = 54

/** Half circles that keep growing, small enough to stay inside the outline of the eye. */
const SPIRAL = "M1 0A2.5 2.5 0 0 1 -4 0A6 6 0 0 1 8 0A10 10 0 0 1 -12 0"

export function PortraitEyes({
  eyes,
  color,
  expression: e,
  animated,
  blink,
  clipId
}: PortraitEyesProps) {
  const isDot = eyes === "dot"
  // The eyes of a preview are open and look ahead, so nothing sticks out of them.
  const clipped = animated || e.irisX !== 0 || e.irisY !== 0
  const line = {
    stroke: INK,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const
  }

  return (
    <g className={animated && blink ? "portrait-eyes portrait-blink" : "portrait-eyes"}>
      {[166, 234].map((x) => {
        const wink = x > 200 ? e.wink : 0
        const upper = e.eyeUpper + (-16 - e.eyeUpper) * wink
        const lower = e.eyeLower + (-16 - e.eyeLower) * wink
        const corner = e.eyeCorner + (6 - e.eyeCorner) * wink
        // The pupil of a dot cannot move inside it, so the whole eye does.
        const look = isDot ? (1 - e.gaze) * 0.6 : 0
        const irisX = e.irisX + (x < 200 ? e.irisCross : -e.irisCross)
        const openness = Math.min(1, (lower - upper) / OPEN_HEIGHT)
        // A dot grows wider as it closes, so a smiling dot is a visible curve and not a speck.
        const width = isDot ? 15 - 8 * openness : 17
        const height = isDot ? 0.5 + 0.5 * (1 - openness) : 1
        // It goes away as the eye closes, or a closed one would be a crooked line.
        const slant = e.eyeSlant * Math.max(0, openness) * (x < 200 ? 1 : -1)
        const left = corner - slant
        const right = corner + slant
        const shape = `M${-width} ${left}C${-width} ${upper * height - slant} ${width} ${upper * height + slant} ${width} ${right}C${width} ${lower * height} ${-width} ${lower * height} ${-width} ${left}Z`

        return (
          <g
            key={x}
            transform={`translate(${x + irisX * look} ${197 + e.irisY * look}) scale(${e.eyeSize})`}
          >
            {clipped && (
              <clipPath id={`${clipId}-${x}`}>
                <path d={shape} />
              </clipPath>
            )}
            <path d={shape} fill={isDot ? INK : "#fff"} opacity={isDot ? 1 - e.dizzy : 1} />
            <g clipPath={clipped ? `url(#${clipId}-${x})` : undefined}>
              <g
                className="portrait-gaze"
                style={{ "--gaze": e.gaze } as CSSProperties}
                opacity={1 - e.dizzy}
              >
                <g
                  transform={`translate(${isDot ? e.irisX * e.gaze : irisX} ${isDot ? e.irisY * e.gaze : e.irisY})${e.irisSize === 1 ? "" : ` scale(${e.irisSize})`}`}
                >
                  {!isDot && (
                    <>
                      <circle r="14" fill={EYE_COLORS[color]} />
                      <circle r="8.5" fill={INK} />
                    </>
                  )}
                  <circle cx={isDot ? 2 : 4} cy={isDot ? -3 : -5} r={isDot ? 2.5 : 4} fill="#fff" />
                </g>
              </g>
            </g>
            {e.dizzy > 0 && (
              <g opacity={e.dizzy} transform={`scale(${(isDot ? 1.15 : 1) * e.dizzy})`}>
                <path
                  className="portrait-spiral"
                  d={SPIRAL}
                  fill="none"
                  {...line}
                  strokeWidth="4"
                />
              </g>
            )}
            <path
              d={shape}
              fill="none"
              {...line}
              strokeWidth={7 - 2 * openness}
              // A dot is smaller than the spiral, so the spiral takes its place.
              opacity={isDot ? 1 - e.dizzy : 1}
            />
            {eyes === "lashes" && (
              // Mirrored on the left eye, so the lashes always point away from the nose.
              <path
                d="M15 -10L25 -16M17 -2L28 -4"
                transform={`${x < 200 ? "scale(-1 1) " : ""}translate(0 ${corner + (27 + upper) * 0.3})`}
                fill="none"
                {...line}
                strokeWidth="5"
              />
            )}
          </g>
        )
      })}
    </g>
  )
}
