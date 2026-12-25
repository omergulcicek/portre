import { INK } from "@/features/portraits/constants/palette.constants"

/** A handkerchief that hangs from the hand at 0,0. */
export function TrickHandkerchief() {
  return (
    <g data-prop="handkerchief" opacity="0">
      <path
        d="M0 -4C16 4 34 4 44 16C40 30 48 44 40 60C26 54 14 64 0 56C-6 38 4 20 0 -4Z"
        fill="#fff"
        stroke={INK}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M12 12C16 26 12 38 14 50M28 16C32 28 28 40 30 50"
        fill="none"
        stroke="#e2574c"
        strokeWidth="4"
      />
    </g>
  )
}
