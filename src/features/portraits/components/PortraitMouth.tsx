import type { Expression } from "@/features/portraits/constants/expressions.constants"
import { INK } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitMouthProps = {
  expression: Expression
  beard: Portrait["beard"]
  /** The skin in shadow, for a hint of the lower lip. */
  shade: string
  clipId: string
  /** The color of a lipstick. */
  lips?: string
}

/** Makes room for the beard: under a mustache, over a chin beard, or between the two. */
const FITS: Partial<Record<Portrait["beard"], string>> = {
  mustache: "translate(0 4)",
  crescent: "matrix(0.76 0 0 0.7 48 78)",
  goatee: "matrix(0.84 0 0 0.84 32 35)",
  circle: "matrix(0.8 0 0 0.66 40 88)",
  balbo: "matrix(0.8 0 0 0.66 40 88)",
  braided: "matrix(0.8 0 0 0.66 40 88)",
  thin: "matrix(0.8 0 0 0.66 40 88)",
  short: "matrix(0.84 0 0 0.84 32 41.5)",
  full: "translate(0 4)"
}

export function PortraitMouth({ expression: e, beard, shade, clipId, lips }: PortraitMouthProps) {
  const left = e.mouthX - e.mouthWidth
  const right = e.mouthX + e.mouthWidth
  const innerLeft = e.mouthX - e.mouthWidth * e.mouthRoundness
  const innerRight = e.mouthX + e.mouthWidth * e.mouthRoundness
  const wave = e.mouthWave
  const lip = Math.max(e.mouthLeft, e.mouthRight, (e.mouthLeft + 3 * e.mouthLower) / 4) + 9
  // An open or wavy mouth takes up that room, and is easy to see without it.
  // The tip of a circle beard takes it at any time.
  const lipOpacity =
    beard === "circle" || beard === "balbo" || beard === "braided" || beard === "long"
      ? 0
      : Math.max(0, 0.7 - (e.mouthLower - e.mouthUpper + wave) / 10 - e.cheeks)
  const shape = `M${left} ${e.mouthLeft}C${innerLeft} ${e.mouthUpper - wave} ${innerRight} ${e.mouthUpper + wave} ${right} ${e.mouthRight}C${innerRight} ${e.mouthLower + wave} ${innerLeft} ${e.mouthLower - wave} ${left} ${e.mouthLeft}Z`

  // The same outline with its lower edge pulled up, so the teeth come and go from the upper lip.
  const edge = e.mouthUpper + (e.mouthLower - e.mouthUpper) * e.teeth
  const teeth = `M${left} ${e.mouthLeft}C${innerLeft} ${e.mouthUpper - wave} ${innerRight} ${e.mouthUpper + wave} ${right} ${e.mouthRight}C${innerRight} ${edge + wave} ${innerLeft} ${edge - wave} ${left} ${e.mouthLeft}Z`

  return (
    <g transform={FITS[beard]}>
      {lips && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={shape} stroke={INK} strokeWidth="23" />
          <path d={shape} stroke={lips} strokeWidth="14.5" />
        </g>
      )}
      <path d={shape} fill="#8c2f3b" />
      {lipOpacity > 0 && !lips && (
        <path
          d={`M${e.mouthX - 8} ${lip}Q${e.mouthX} ${lip + 4} ${e.mouthX + 8} ${lip}`}
          fill="none"
          stroke={shade}
          strokeOpacity={lipOpacity}
          strokeWidth="5"
          strokeLinecap="round"
        />
      )}
      {e.tongue > 0 && (
        <>
          <clipPath id={clipId}>
            <path d={shape} />
          </clipPath>
          <ellipse
            clipPath={`url(#${clipId})`}
            cx={e.mouthX}
            cy={(e.mouthLeft + 3 * e.mouthLower) / 4 + 1}
            rx={e.mouthWidth * 0.65}
            ry={10 * e.tongue}
            fill="#f58a8f"
          />
        </>
      )}
      {e.teeth > 0 && <path d={teeth} fill="#fff" />}
      <path
        d={shape}
        fill="none"
        stroke={INK}
        strokeWidth={lips ? 5 : 7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}
