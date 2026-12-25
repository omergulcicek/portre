import { HEADWEAR_COLORS, INK } from "@/features/portraits/constants/palette.constants"

/** A flat cap that leans to one side, down to the ear, with its short peak under it. */
export function PortraitLeaningCap() {
  const { base, shade } = HEADWEAR_COLORS.cream

  return (
    <g stroke={INK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M170 122C214 124 272 138 322 162C330 168 326 178 316 177C268 180 208 172 160 142Z"
        fill={shade}
      />
      <path
        d="M106 146C86 134 82 108 98 88C122 60 176 48 224 62C274 78 312 116 332 152C337 162 330 168 320 165C262 142 172 124 106 146Z"
        fill={base}
      />
      <path
        d="M98 116C116 96 146 92 176 98C226 108 274 128 306 148"
        fill="none"
        stroke={shade}
        strokeWidth="5"
      />
    </g>
  )
}
