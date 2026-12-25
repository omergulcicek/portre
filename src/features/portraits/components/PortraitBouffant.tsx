import { GALA, INK } from "@/features/portraits/constants/palette.constants"

/** The angles of the rays, longer and shorter ones in turn. */
const RAYS = Array.from({ length: 13 }, (_, index) => ({
  angle: -84 + index * 14,
  length: index % 2 === 0 ? 150 : 134,
  colors: index % 2 === 0 ? [GALA.stone, GALA.crystal] : [GALA.crystal, GALA.stone]
}))

/** Big black curls, with rays of crystal that stand up behind them. */
export function PortraitBouffant() {
  return (
    <g stroke={INK} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
      {RAYS.map(({ angle, length, colors: [tip, bead] }) => (
        <g key={angle} transform={`translate(200 178) rotate(${angle})`}>
          <path d={`M0 -90V${6 - length}`} strokeWidth="11" />
          <path d={`M0 -90V${6 - length}`} stroke={GALA.setting} strokeWidth="4.5" />
          <path
            d={`M0 ${-length - 8}L7 ${3 - length}L0 ${14 - length}L-7 ${3 - length}Z`}
            fill={tip}
            strokeWidth="4.5"
          />
          <circle cy={28 - length} r="5.5" fill={bead} strokeWidth="4" />
        </g>
      ))}
      <path
        d="M146 268C142 286 128 298 110 300C116 294 116 290 114 286C98 296 78 292 68 280C78 280 82 274 80 266C66 260 62 244 70 230C58 214 62 190 76 180C70 156 82 132 98 124C104 96 132 76 160 78C180 62 222 62 242 78C272 78 298 100 304 126C320 136 328 160 322 180C338 192 340 214 330 230C338 246 334 260 320 266C318 274 322 280 332 280C322 292 302 296 286 286C284 290 284 294 290 300C272 298 258 286 254 268C264 250 272 196 266 158C262 164 258 160 254 152C236 150 216 138 208 118C194 138 170 148 146 150C132 170 128 196 132 220C136 240 142 254 146 268Z"
        fill={GALA.hair}
      />
      <path
        d="M206 118C200 104 180 96 158 100M106 172C100 148 112 122 136 114M96 236C88 214 94 194 104 184M112 268C102 258 100 246 104 236M232 128C228 112 236 98 254 96M270 164C254 146 258 122 276 118M296 190C288 172 292 156 302 150M304 246C312 232 310 214 300 206M282 252C290 240 288 226 282 218"
        fill="none"
        stroke={GALA.lock}
        strokeWidth="5"
      />
    </g>
  )
}
