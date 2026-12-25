import type { Expression } from "@/features/portraits/constants/expressions.constants"
import { HAIR_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import { airIn, puff } from "@/features/portraits/helpers/puff"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitBeardProps = {
  beard: Portrait["beard"]
  color: Portrait["hairColor"]
  face: Portrait["face"]
  expression: Expression
  /** The outline of a mustache that only one person has. */
  ownMustache?: string
  /** A hood or a headscarf covers the chest, and a long beard ends under it. */
  tucked: boolean
  /** Stubble is on the skin itself. The mouth sits over the beard and under the mustache. */
  layer: "stubble" | "beard" | "mustache"
}

type Point = readonly [x: number, y: number]

const MUSTACHE =
  "M200 229C189 219 167 223 152 243C170 251 190 250 200 240C210 250 230 251 248 243C233 223 211 219 200 229Z"

const STUBBLE =
  "M110 206C124 222 136 240 156 244C166 230 184 225 200 230C216 225 234 230 244 244C264 240 276 222 290 206V300H110Z"

const STUBBLE_HAIRS =
  "M137 240V245M147 254V259M160 252V257M158 268V273M172 262V267M176 278V283M192 274V279M208 274V279M224 278V283M228 262V267M242 268V273M240 252V257M253 254V259M263 240V245M180 235V239M193 237V241M207 237V241M220 235V239"

/** How low each chin comes. A chin beard grows a little past it. */
const CHINS: Record<Portrait["face"], number> = { round: 280, oval: 293, square: 284, heart: 292 }

/** The jaw of each face, a few pixels fuller, so a short beard keeps its shape. */
const JAWS: Record<Portrait["face"], string> = {
  round: "C276 252 249 290 200 290C151 290 124 252 125 180",
  oval: "C276 244 243 303 200 303C157 303 124 244 125 180",
  square: "C278 258 273 294 225 294L175 294C127 294 122 258 125 180",
  heart: "C278 234 227 302 200 302C173 302 122 234 125 180"
}

/** From one ear to the other, over the upper lip, then the opening around the mouth. */
const SHORT_BEARD =
  "C132 212 143 236 157 247C159 239 165 233 173 231C182 228 192 228 200 231C208 228 218 228 227 231C235 233 241 239 243 247C257 236 268 212 275 180ZM200 241C184 237 169 240 168 251C167 264 180 273 200 273C220 273 233 264 232 251C231 240 216 237 200 241Z"

/**
 * A long beard keeps the character of the face: a wide, long, square or pointed outline. Beside the ear
 * it runs along the cheek, or its line would be a second one on the ear.
 */
const FULL_JAWS: Record<Portrait["face"], string> = {
  round: "L275 222C290 262 262 314 200 314C138 314 110 262 125 222L125 194",
  oval: "L274 220C280 262 238 330 200 330C162 330 120 262 126 220L125 194",
  square:
    "L276 222C284 244 285 272 280 290C274 314 252 318 230 318L170 318C148 318 126 314 120 290C115 272 116 244 124 222L125 194",
  heart: "L274 214C276 250 246 292 215 321C207 330 193 330 185 321C154 292 124 250 126 214L125 194"
}

/** The cheeks above it, from one ear to the other. */
const FULL_CHEEKS: Record<Portrait["face"], string> = {
  round: "C129 220 139 240 157 241C184 230 216 230 243 241C261 240 271 220 275 194",
  oval: "C131 210 139 228 157 239C184 230 216 230 243 239C261 228 269 210 275 194",
  square: "C129 220 136 243 157 245C184 230 216 230 243 245C264 243 271 220 275 194",
  heart: "C133 206 145 224 157 239C184 230 216 230 243 239C255 224 267 206 275 194"
}

const FULL_OPENING =
  "M200 236C176 236 164 244 166 254C169 291 231 291 234 254C236 244 224 236 200 236Z"

const FULL_STRANDS =
  "M184 292C185 298 188 303 193 307M216 292C215 298 212 303 207 307M160 264C162 275 167 284 174 291M240 264C238 275 233 284 226 291"

/** The right half of a long beard, from the ear down to its tip on the chest. */
const LONG_JAWS: Record<Portrait["face"], readonly Point[]> = {
  round: [
    [75, 222],
    [88, 262],
    [58, 306],
    [38, 338],
    [26, 358],
    [13, 376],
    [0, 380]
  ],
  oval: [
    [74, 220],
    [80, 262],
    [54, 306],
    [35, 340],
    [24, 360],
    [12, 378],
    [0, 382]
  ],
  square: [
    [76, 222],
    [86, 252],
    [84, 284],
    [62, 316],
    [42, 344],
    [20, 378],
    [0, 380]
  ],
  heart: [
    [74, 214],
    [77, 252],
    [50, 302],
    [33, 338],
    [23, 360],
    [12, 378],
    [0, 382]
  ]
}

/** Shaved clean on the cheeks and below the mouth. */
const LONG_CHEEKS =
  "C130 226 142 250 162 257C174 268 186 266 200 264C214 266 226 268 238 257C258 250 270 226 275 194Z"

function longBeard(face: Portrait["face"], tucked: boolean) {
  const half = LONG_JAWS[face]
  const at = (index: number, side: 1 | -1) => {
    const [x, y] = half[index] ?? [0, 0]
    return `${200 + side * x} ${tucked && y > 300 ? 300 + (y - 300) * 0.6 : y}`
  }
  const down = `L${at(0, 1)}C${at(1, 1)} ${at(2, 1)} ${at(3, 1)}C${at(4, 1)} ${at(5, 1)} ${at(6, 1)}`
  const up = `C${at(5, -1)} ${at(4, -1)} ${at(3, -1)}C${at(2, -1)} ${at(1, -1)} ${at(0, -1)}`
  return `M275 194${down}${up}L125 194${LONG_CHEEKS}`
}

const LONG_STRANDS =
  "M200 290V340M178 284C179 306 184 326 190 342M222 284C221 306 216 326 210 342M156 274C158 290 163 304 170 316M244 274C242 290 237 304 230 316"

/** What is shaved every few days, over the lip only. */
const LIP_STUBBLE =
  "M200 231C188 226 172 229 160 243C174 239 188 239 200 241C212 239 226 239 240 243C228 229 212 226 200 231Z"

const LIP_HAIRS = "M172 234V238M182 231V236M192 232V237M208 232V237M218 231V236M228 234V238"

const THIN_MUSTACHE =
  "M200 233C189 232 178 234 171 240C168 243 170 247 174 246C182 243 191 242 200 242C209 242 218 243 226 246C230 247 232 243 229 240C222 234 211 232 200 233Z"

/** Two sharp halves that do not touch. */
const SPLIT_MUSTACHE =
  "M196 234C184 230 172 235 162 249C175 246 187 247 196 243ZM204 234C216 230 228 235 238 249C225 246 213 247 204 243Z"

const MUSTACHES: Partial<Record<Portrait["beard"], string>> = {
  mustache: MUSTACHE,
  circle: THIN_MUSTACHE,
  balbo: SPLIT_MUSTACHE,
  braided: THIN_MUSTACHE,
  thin: THIN_MUSTACHE,
  full: MUSTACHE
}

/** The upper edge of a thin beard, back along the jaw: narrow on the cheeks, taller on the chin. */
const THIN_CHEEKS: Record<Portrait["face"], string> = {
  round: "C128 249 154 274 200 274C246 274 272 249 275 180",
  oval: "C127 243 158 279 200 279C242 279 273 243 275 180",
  square: "C126 253 131 279 176 279L224 279C269 279 274 253 275 180",
  heart: "C126 234 168 280 200 280C232 280 274 234 275 180"
}

/** Where the ends of a crescent hang down to, on both sides of the chin and inside the jaw. */
const CRESCENT_ENDS: Record<Portrait["face"], Point> = {
  round: [37, 269],
  oval: [37, 281],
  square: [40, 277],
  heart: [32, 273]
}

/** Thick over the lip, around the mouth and down beside the chin. */
function crescentMustache(face: Portrait["face"]) {
  const [x, y] = CRESCENT_ENDS[face]
  const r = (dx: number, dy: number) => `${200 + dx} ${dy}`
  const l = (dx: number, dy: number) => r(-dx, dy)
  // One line all around, or a seam would show between the halves.
  return [
    `M200 231C${r(12, 224)} ${r(38, 226)} ${r(46, 244)}C${r(51, 256)} ${r(x + 9, y - 6)} ${r(x + 2, y)}`,
    `C${r(x - 2, y + 4)} ${r(x - 8, y + 1)} ${r(x - 8, y - 5)}`,
    `C${r(31, 255)} ${r(29, 249)} ${r(22, 247)}C${r(14, 245)} ${r(7, 243)} 200 245`,
    `C${l(7, 243)} ${l(14, 245)} ${l(22, 247)}C${l(29, 249)} ${l(31, 255)} ${l(x - 8, y - 5)}`,
    `C${l(x - 8, y + 1)} ${l(x - 2, y + 4)} ${l(x + 2, y)}`,
    `C${l(x + 9, y - 6)} ${l(51, 256)} ${l(46, 244)}C${l(38, 226)} ${l(12, 224)} 200 231Z`
  ].join("")
}

function chinBeard(face: Portrait["face"], top: number) {
  // On a short chin it hangs a little lower, or it would be too flat to read as hair.
  const tip = Math.max(CHINS[face] + 9, 299)
  return `M179 ${top}C189 ${top + 3} 211 ${top + 3} 221 ${top}C223 ${top + 16} 214 ${tip} 200 ${tip}C186 ${tip} 177 ${top + 16} 179 ${top}Z`
}

/** Half of the edge from the end on the jaw to the chin, as distances from the middle and heights. */
const ANCHORS: Record<
  Portrait["face"],
  readonly [end: Point, near: Point, low: Point, foot: Point]
> = {
  round: [
    [36, 270],
    [24, 281],
    [14, 291],
    [0, 291]
  ],
  oval: [
    [34, 279],
    [25, 289],
    [15, 302],
    [0, 302]
  ],
  square: [
    [38, 282],
    [34, 292],
    [22, 296],
    [0, 296]
  ],
  heart: [
    [27, 276],
    [21, 288],
    [12, 302],
    [0, 302]
  ]
}

/** The same edge for a balbo, which goes on along the jaw and ends in a point below the cheek. */
const WINGS: typeof ANCHORS = {
  round: [
    [60, 249],
    [48, 278],
    [26, 294],
    [0, 294]
  ],
  oval: [
    [58, 253],
    [45, 285],
    [22, 304],
    [0, 304]
  ],
  square: [
    [70, 252],
    [66, 298],
    [40, 298],
    [0, 298]
  ],
  heart: [
    [52, 249],
    [38, 282],
    [16, 304],
    [0, 304]
  ]
}

/** A narrow tip under the lower lip that widens over the chin and thins out along the jaw. */
function anchorBeard(
  face: Portrait["face"],
  { mouthLeft, mouthLower, mouthWave }: Expression,
  edges = ANCHORS
) {
  // An open mouth pushes the tip down. The numbers follow the size of the mouth in this beard.
  const mouth = 0.66 * ((mouthLeft + 3 * mouthLower) / 4 + mouthWave * 0.2) + 88
  const tip = Math.max(264, mouth + 9)
  const [end, near, low, foot] = edges[face]
  const right = ([x, y]: Point) => `${200 + x} ${y}`
  const left = ([x, y]: Point) => `${200 - x} ${y}`
  const top: Point = [4, tip + 2]
  const cap: Point = [3, tip - 1]
  const neck: Point = [7, tip + 9]
  const flare: Point = edges === WINGS ? [near[0] - 14, near[1] + 1] : [16, end[1] + 2]

  return `M${left(top)}C${left(cap)} ${right(cap)} ${right(top)}C${right(neck)} ${right(flare)} ${right(end)}C${right(near)} ${right(low)} ${right(foot)}C${left(low)} ${left(near)} ${left(end)}C${left(flare)} ${left(neck)} ${left(top)}Z`
}

function beardShape({
  beard,
  face,
  expression,
  tucked
}: Omit<PortraitBeardProps, "color" | "layer">) {
  switch (beard) {
    case "goatee":
      return chinBeard(face, 268)
    case "circle":
    case "braided":
      return anchorBeard(face, expression)
    case "balbo":
      return anchorBeard(face, expression, WINGS)
    case "thin":
      return `M275 180${JAWS[face]}${THIN_CHEEKS[face]}Z`
    case "short":
      return `M275 180${JAWS[face]}${SHORT_BEARD}`
    case "long":
      return longBeard(face, tucked)
    case "full":
      return `M275 194${FULL_JAWS[face]}${FULL_CHEEKS[face]}Z${FULL_OPENING}`
    default:
      return undefined
  }
}

export function PortraitBeard({
  beard,
  color,
  face,
  expression,
  ownMustache,
  tucked,
  layer
}: PortraitBeardProps) {
  if (layer === "stubble") {
    if (beard !== "stubble" && beard !== "long") return null
    const long = beard === "long"
    // Silver is so close to light skin that it needs a denser layer.
    const density = color === "silver" ? 0.65 : 0.34

    return (
      <g>
        <path d={long ? LIP_STUBBLE : STUBBLE} fill={HAIR_COLORS[color]} opacity={density} />
        <path
          d={long ? LIP_HAIRS : STUBBLE_HAIRS}
          stroke={INK}
          strokeOpacity="0.55"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
    )
  }

  const isLight = ["circle", "balbo", "braided", "thin"].includes(beard)
  const isBushy = ["mustache", "full", "long"].includes(beard)
  const mustache = ownMustache ?? (beard === "crescent" ? crescentMustache(face) : MUSTACHES[beard])
  const shape = layer === "mustache" ? mustache : beardShape({ beard, face, expression, tucked })
  if (!shape) return null
  const outline = layer === "beard" ? puff(shape, airIn(face, expression.cheeks)) : shape

  return (
    <>
      {beard === "braided" &&
        layer === "beard" &&
        [-13, 13].map((x) => (
          <g
            key={x}
            transform={`translate(${200 + x} ${CHINS[face]})`}
            stroke={INK}
            strokeWidth="4"
          >
            {[38, 26, 14].map((y) => (
              <ellipse key={y} cy={y} rx={12 - y / 9} ry="9" fill={HAIR_COLORS[color]} />
            ))}
            <circle cy="49" r="6" fill={x < 0 ? "#e0574d" : "#f5bd42"} strokeWidth="3" />
          </g>
        ))}
      <path
        d={outline}
        fill={HAIR_COLORS[color]}
        fillRule="evenodd"
        stroke={INK}
        strokeWidth={ownMustache && layer === "mustache" ? 4 : isBushy ? 6 : isLight ? 4 : 5}
        strokeLinejoin="round"
      />
      {(beard === "full" || beard === "long") && layer === "beard" && (
        <path
          d={beard === "long" ? LONG_STRANDS : FULL_STRANDS}
          fill="none"
          stroke={INK}
          strokeOpacity="0.4"
          strokeWidth="4"
          strokeLinecap="round"
        />
      )}
    </>
  )
}
