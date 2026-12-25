import { INK } from "@/features/portraits/constants/palette.constants"

/** A classic football. Its middle is at 0,0. */
export function TrickBall() {
  return (
    <g data-prop="ball" opacity="0" stroke={INK} strokeLinejoin="round" strokeLinecap="round">
      <circle r="26" fill="#fff" strokeWidth="6" />
      <path d="M0 -10L9.5 -3L6 8H-6L-9.5 -3Z" fill={INK} strokeWidth="2" />
      <path
        d="M0 -10V-22M9.5 -3L21 -7M6 8L13 18M-6 8L-13 18M-9.5 -3L-21 -7"
        fill="none"
        strokeWidth="3.5"
      />
    </g>
  )
}
