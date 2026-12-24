import { INK } from "@/features/portraits/constants/palette.constants"

/** The little cloud of air that comes out of the mouth. */
export function PortraitBreath() {
  return (
    <g className="portrait-breath">
      <path
        d="M-17 11C-28 11 -30 -3 -19 -6C-18 -18 -1 -21 5 -12C16 -17 26 -7 20 2C24 10 15 14 9 11Z"
        fill="#fff"
        stroke={INK}
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </g>
  )
}
