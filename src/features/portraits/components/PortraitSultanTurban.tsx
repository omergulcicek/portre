import { HEADWEAR_COLORS, INK } from "@/features/portraits/constants/palette.constants"

/** Wound much wider than the turban everybody can pick, around a red felt cap with ribs. */
export function PortraitSultanTurban() {
  const { base, shade } = HEADWEAR_COLORS.white
  const line = { stroke: INK, strokeWidth: 7 }
  const fold = { fill: "none", strokeWidth: 5 }

  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M148 62C150 36 171 25 200 25C229 25 250 36 252 62Z" fill="#a52f3b" {...line} />
      <path
        d="M178 32C173 37 171 42 170 47M200 30V45M222 32C227 37 229 42 230 47"
        {...fold}
        stroke="#74192a"
      />
      <path
        d="M106 154C70 150 45 124 51 92C59 56 124 38 200 38C276 38 341 56 349 92C355 124 330 150 294 154C240 131 160 131 106 154Z"
        fill={base}
        {...line}
      />
      {/* Rolls of cloth, one twisted around the next. */}
      <path
        d="M92 58C70 82 72 112 96 132M128 46C100 74 106 112 140 134M168 40C140 66 146 106 188 128M214 40C188 62 196 100 238 128M262 46C238 64 246 98 284 134M306 58C288 74 296 98 324 122"
        fill="none"
        {...line}
        strokeWidth="5"
      />
      <path
        d="M112 62C96 84 100 108 118 124M148 54C128 76 132 104 160 124M192 52C172 72 178 98 208 118M238 54C220 70 228 94 258 116M284 62C272 76 278 94 300 112M66 92C66 102 70 110 76 118"
        {...fold}
        stroke={shade}
      />
    </g>
  )
}
