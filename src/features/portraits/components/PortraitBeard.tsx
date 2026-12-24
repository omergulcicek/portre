import type { Expression } from "@/features/portraits/constants/expressions.constants"
import { HAIR_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import { airIn, puff } from "@/features/portraits/helpers/puff"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitBeardProps = {
  beard: Portrait["beard"]
  color: Portrait["hairColor"]
  face: Portrait["face"]
  expression: Expression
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

/** A long beard keeps the character of the face: a wide, long, square or pointed outline. */
const FULL_JAWS: Record<Portrait["face"], string> = {
  round: "C291 256 262 314 200 314C138 314 109 256 123 194",
  oval: "C283 250 238 330 200 330C162 330 117 250 123 194",
  square:
    "C281 236 285 270 280 290C274 314 252 318 230 318L170 318C148 318 126 314 120 290C115 270 119 236 123 194",
  heart: "C281 242 246 292 215 321C207 330 193 330 185 321C154 292 119 242 123 194"
}

/** The cheeks above it, from one ear to the other. */
const FULL_CHEEKS: Record<Portrait["face"], string> = {
  round: "C127 222 139 240 157 241C184 230 216 230 243 241C261 240 273 222 277 194",
  oval: "C131 210 139 228 157 239C184 230 216 230 243 239C261 228 269 210 277 194",
  square: "C125 226 126 246 157 245C184 230 216 230 243 245C274 246 275 226 277 194",
  heart: "C137 202 147 222 157 239C184 230 216 230 243 239C253 222 263 202 277 194"
}

const FULL_OPENING =
  "M200 236C176 236 164 244 166 254C169 291 231 291 234 254C236 244 224 236 200 236Z"

const FULL_STRANDS =
  "M184 292C185 298 188 303 193 307M216 292C215 298 212 303 207 307M160 264C162 275 167 284 174 291M240 264C238 275 233 284 226 291"

const THIN_MUSTACHE =
  "M200 233C189 232 178 234 171 240C168 243 170 247 174 246C182 243 191 242 200 242C209 242 218 243 226 246C230 247 232 243 229 240C222 234 211 232 200 233Z"

const MUSTACHES: Partial<Record<Portrait["beard"], string>> = {
  mustache: MUSTACHE,
  circle: THIN_MUSTACHE,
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

/** How low the ends of a crescent come. On the jaw line they would look like a closed beard. */
const CRESCENT_ENDS: Record<Portrait["face"], number> = {
  round: 266,
  oval: 277,
  square: 275,
  heart: 267
}

/** A moon that opens downwards, around the mouth. */
function crescentMustache(face: Portrait["face"]) {
  const end = CRESCENT_ENDS[face]
  return `M200 233C212 228 230 231 236 245C240 255 235 ${end - 6} 225 ${end}C230 ${end - 9} 231 255 225 249C218 243 208 242 200 243C192 242 182 243 175 249C169 255 170 ${end - 9} 175 ${end}C165 ${end - 6} 160 255 164 245C170 231 188 228 200 233Z`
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

/** A narrow tip under the lower lip that widens over the chin and thins out along the jaw. */
function anchorBeard(face: Portrait["face"], { mouthLeft, mouthLower, mouthWave }: Expression) {
  // An open mouth pushes the tip down. The numbers follow the size of the mouth in this beard.
  const mouth = 0.66 * ((mouthLeft + 3 * mouthLower) / 4 + mouthWave * 0.2) + 88
  const tip = Math.max(264, mouth + 9)
  const [end, near, low, foot] = ANCHORS[face]
  const right = ([x, y]: Point) => `${200 + x} ${y}`
  const left = ([x, y]: Point) => `${200 - x} ${y}`
  const top: Point = [4, tip + 2]
  const cap: Point = [3, tip - 1]
  const neck: Point = [7, tip + 9]
  const flare: Point = [16, end[1] + 2]

  return `M${left(top)}C${left(cap)} ${right(cap)} ${right(top)}C${right(neck)} ${right(flare)} ${right(end)}C${right(near)} ${right(low)} ${right(foot)}C${left(low)} ${left(near)} ${left(end)}C${left(flare)} ${left(neck)} ${left(top)}Z`
}

function beardShape(beard: Portrait["beard"], face: Portrait["face"], expression: Expression) {
  switch (beard) {
    case "goatee":
      return chinBeard(face, 268)
    case "circle":
      return anchorBeard(face, expression)
    case "thin":
      return `M275 180${JAWS[face]}${THIN_CHEEKS[face]}Z`
    case "short":
      return `M275 180${JAWS[face]}${SHORT_BEARD}`
    case "full":
      return `M277 194${FULL_JAWS[face]}${FULL_CHEEKS[face]}Z${FULL_OPENING}`
    default:
      return undefined
  }
}

export function PortraitBeard({ beard, color, face, expression, layer }: PortraitBeardProps) {
  if (layer === "stubble") {
    if (beard !== "stubble" && beard !== "crescent") return null
    // Silver is so close to light skin that it needs a denser layer.
    const density = color === "silver" ? 0.65 : 0.34

    return (
      <g>
        {/* Only a shadow around a crescent, so the mustache stays in front. */}
        <path
          d={STUBBLE}
          fill={HAIR_COLORS[color]}
          opacity={beard === "crescent" ? density / 2 : density}
        />
        {beard === "stubble" && (
          <path
            d={STUBBLE_HAIRS}
            stroke={INK}
            strokeOpacity="0.55"
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}
      </g>
    )
  }

  const isLight = beard === "circle" || beard === "thin"
  const isBushy = beard === "mustache" || beard === "full"
  const mustache = beard === "crescent" ? crescentMustache(face) : MUSTACHES[beard]
  const shape = layer === "mustache" ? mustache : beardShape(beard, face, expression)
  if (!shape) return null
  const outline = layer === "beard" ? puff(shape, airIn(face, expression.cheeks)) : shape

  return (
    <>
      <path
        d={outline}
        fill={HAIR_COLORS[color]}
        fillRule="evenodd"
        stroke={INK}
        strokeWidth={isBushy ? 6 : isLight ? 4 : 5}
        strokeLinejoin="round"
      />
      {beard === "full" && layer === "beard" && (
        <path
          d={FULL_STRANDS}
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
