import { SIDES } from "@/features/portraits/constants/drawing.constants"
import { HAIR_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import { curl } from "@/features/portraits/helpers/curl"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitCurlsProps = {
  color: Portrait["hairColor"]
  layer: "back" | "front"
  /** Under a hat the strands start inside it. */
  underHat: boolean
  /** The hat is in the air for a moment, and only the top of the hair is added. */
  hatOff: boolean
}

/** Where the strands end: no two next to each other are the same length. */
const ENDS = [296, 318, 286, 308, 276, 300]

/** A row of strands on the left. `place` gives each its line, `t` goes from 0 outside to 1 inside. */
const row = (count: number, place: (t: number, end: number, index: number) => string) =>
  Array.from({ length: count }, (_, index) =>
    place(index / (count - 1), ENDS[index % ENDS.length] ?? 300, index)
  )

/** Behind the neck. */
const BACK = row(6, (t, end, index) =>
  curl(
    [
      [122 + t * 14, 128],
      [102 + t * 34, 190],
      [90 + t * 66, end]
    ],
    4,
    34,
    index * 1.7
  )
)

const UNDER_HAT = row(3, (t, end, index) =>
  curl(
    [
      [118 + t * 14, 124],
      [110 + t * 14, 176],
      [106 + t * 14, 226],
      [100 + t * 16, end - 10]
    ],
    4,
    32,
    index * 2.1
  )
)

/** From the parting to where those start. */
const UNDER_CROWN = row(3, (t, _, index) =>
  curl(
    [
      [198, 80 + t * 16],
      [160 + t * 4, 84 + t * 16],
      [128 + t * 14, 100 + t * 12],
      [118 + t * 14, 128]
    ],
    3.5,
    32,
    index * 1.9
  )
)

/** From the parting over the head and down the side. */
const OVER_HEAD = row(5, (t, end, index) =>
  curl(
    [
      [198, 78 + t * 18],
      [160 + t * 4, 82 + t * 20],
      [122 + t * 14, 108 + t * 16],
      [108 + t * 18, 150 + t * 6],
      [100 + t * 20, 206],
      [92 + t * 24, end - 6]
    ],
    3.5,
    32,
    index * 1.9
  )
)

const CROWN =
  "M200 74C150 74 116 100 108 150L128 158C136 130 162 110 200 100C238 110 264 130 272 158L292 150C284 100 250 74 200 74Z"

/** Two fall over the face. */
const LOOSE = [
  curl(
    [
      [214, 102],
      [204, 146],
      [200, 190]
    ],
    5,
    36,
    1
  ),
  curl(
    [
      [166, 106],
      [146, 146],
      [137, 190],
      [140, 226]
    ],
    4,
    36
  )
]

/** Thin curly strands down to the shoulders, parted in the middle. */
export function PortraitCurls({ color, layer, underHat, hatOff }: PortraitCurlsProps) {
  const fill = HAIR_COLORS[color]
  const strands = (paths: readonly string[]) =>
    paths.map((path) => (
      <g key={path} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={path} stroke={INK} strokeWidth="9" />
        <path d={path} stroke={fill} strokeWidth="3" />
      </g>
    ))
  const sides = (paths: readonly string[]) =>
    SIDES.map((side) => (
      <g key={side} transform={side}>
        {strands(paths)}
      </g>
    ))

  if (layer === "back") {
    return (
      <>
        {/* Between the strands and the head, or it would look bald there. */}
        <path d="M112 128H288V206Q288 214 280 214H120Q112 214 112 206Z" fill={fill} />
        {sides(BACK)}
      </>
    )
  }

  return (
    <>
      {strands(LOOSE)}
      {!underHat && <path d={CROWN} fill={fill} />}
      {hatOff && !underHat && sides(UNDER_CROWN)}
      {sides(underHat || hatOff ? UNDER_HAT : OVER_HEAD)}
    </>
  )
}
