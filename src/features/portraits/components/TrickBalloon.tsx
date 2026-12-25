import { INK } from "@/features/portraits/constants/palette.constants"

/** How far the balloon is above the hand that holds the string. */
export const STRING = 130

const BURST = [0, 45, 90, 135, 180, 225, 270, 315]

/** A balloon with the end of its string at 0,0, and the burst that is left of it. */
export function TrickBalloon() {
  const line = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const }

  return (
    <>
      <g data-prop="balloon" opacity="0" {...line}>
        <path d={`M0 14C-10 -30 12 -70 0 ${-STRING + 8}`} fill="none" strokeWidth="3.5" />
        <g transform={`translate(0 ${-STRING})`} strokeWidth="6">
          <path d="M-7 10L0 -2L7 10Z" fill="#c93f36" />
          <path
            d="M0 0C-26 -14 -45 -38 -45 -64C-45 -94 -25 -112 0 -112C25 -112 45 -94 45 -64C45 -38 26 -14 0 0Z"
            fill="#e2574c"
          />
          <path d="M-26 -72C-25 -84 -18 -92 -10 -95" fill="none" stroke="#f7a79f" />
        </g>
      </g>
      <g data-prop="burst" opacity="0" {...line} strokeWidth="6">
        {BURST.map((angle) => (
          <path key={angle} d="M0 -30V-50" transform={`rotate(${angle})`} stroke="#e2574c" />
        ))}
      </g>
    </>
  )
}
