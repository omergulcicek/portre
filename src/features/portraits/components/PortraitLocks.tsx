import { SIDES } from "@/features/portraits/constants/drawing.constants"
import { HAIR_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import { puff } from "@/features/portraits/helpers/puff"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitLocksProps = {
  hair: "wavy" | "extraLong"
  color: Portrait["hairColor"]
  layer: "back" | "front"
  /** How full of air the cheeks are, from 0 to 1. */
  cheeks: number
}

type Locks = {
  back: string
  hairline: string
  /** Closes the hairline over the top of the head. */
  crown: string
  /** Falls from behind the ear over the shoulder, and ends along the ear, where it cuts off a beard. Its outer edge runs on from the hair behind it. */
  lock: string
  /** Closes the lock behind the ear. */
  lockTop: string
  strands: string
}

const STYLES: Record<PortraitLocksProps["hair"], Locks> = {
  wavy: {
    back: "M200 66C150 66 112 92 106 132C104 148 94 152 94 170C94 188 102 194 94 210C86 226 70 234 70 256C70 274 84 280 78 300C73 316 58 322 60 342H340C342 322 327 316 322 300C316 280 330 274 330 256C330 234 314 226 306 210C298 194 306 188 306 170C306 152 296 148 294 132C288 92 250 66 200 66Z",
    hairline:
      "M101 189C114 186 125 174 128 154C131 136 150 138 158 126C164 118 170 112 174 100C186 118 204 118 220 126C234 134 242 132 254 142C268 152 274 160 273 168C275 180 286 187 299 189",
    crown:
      "C300 160 290 150 286 132C278 96 246 72 200 72C154 72 122 96 114 132C110 150 100 160 101 189Z",
    lock: "M70 256C70 274 84 280 78 300C73 316 58 322 60 342C62 358 76 367 94 366C114 366 132 358 138 342C144 326 132 318 133 300C134 284 146 276 143 261C141 246 134 240 130 223L117 223",
    lockTop: "V227H100V250Z",
    strands: "M104 238C96 252 108 264 104 280C101 296 90 304 94 322C96 330 100 334 98 342"
  },
  // The ends are below the frame, only the full body shows them.
  extraLong: {
    back: "M200 66C146 66 110 110 110 176C110 204 108 228 104 250C99 280 92 304 90 340H310C308 304 301 280 296 250C292 228 290 204 290 176C290 110 254 66 200 66Z",
    hairline:
      "M110 194C118 186 124 172 130 156C142 134 186 128 200 98C214 128 258 134 270 156C276 172 282 186 290 194",
    crown: "L286 176C286 113 252 70 200 70C148 70 114 113 114 176Z",
    lock: "M108 224C107 233 106 242 104 250C99 280 92 304 90 340C89 356 92 370 97 386C98 404 104 415 114 417C124 415 131 404 132 386C142 362 147 336 145 310C143 280 133 252 130 224L118 223.5",
    lockTop: "Z",
    strands:
      "M184 96C156 108 134 122 122 150M112 254C106 284 103 314 107 346M126 268C130 296 129 326 121 356"
  }
}

/** Hair that comes forward over both shoulders, in front of the clothes. */
export function PortraitLocks({ hair, color, layer, cheeks }: PortraitLocksProps) {
  const { back, hairline, crown, lockTop, strands } = STYLES[hair]
  // The inner edge ends at the cheek, so it moves out with it.
  const lock = STYLES[hair].lock.replace(/C[^C]*$/, (edge) => puff(edge, cheeks * 0.5))
  const fill = HAIR_COLORS[color]
  const line = {
    fill: "none",
    stroke: INK,
    strokeWidth: 7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const
  }

  if (layer === "back") return <path d={back} {...line} fill={fill} />

  return (
    <>
      {/* Only the hairline gets a line here: the outer edge belongs to the hair behind the head. */}
      <path d={`${hairline}${crown}`} fill={fill} />
      <path d={hairline} {...line} />
      {SIDES.map((side) => (
        <g key={side} transform={side}>
          <path d={`${lock}${lockTop}`} fill={fill} />
          <path d={lock} {...line} />
          <path d={strands} {...line} strokeOpacity="0.4" strokeWidth="5" />
        </g>
      ))}
    </>
  )
}
