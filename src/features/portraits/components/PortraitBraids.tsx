import { PortraitBraid } from "@/features/portraits/components/PortraitBraid"
import { SIDES } from "@/features/portraits/constants/drawing.constants"
import { INK } from "@/features/portraits/constants/palette.constants"
import { braid } from "@/features/portraits/helpers/braid"
import type { Strand } from "@/features/portraits/helpers/braid"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitBraidsProps = {
  color: Portrait["hairColor"]
  layer: "back" | "front"
  underHat: boolean
  /** The hat is in the air for a moment. */
  hatOff: boolean
}

/** Under a hat only the hanging part is left: it starts behind the edge and fans out from there. */
const UNDER_HAT: readonly Strand[] = [
  [
    [131, 136],
    [126, 156],
    [121, 178],
    [117, 194]
  ],
  [
    [126, 136],
    [116, 196],
    [104, 290],
    [95, 392],
    [94, 402],
    [93, 411],
    [92, 420]
  ],
  [
    [121, 136],
    [102, 196],
    [87, 290],
    [74, 392],
    [73, 402],
    [72, 411],
    [71, 420]
  ],
  [
    [116, 136],
    [90, 196],
    [74, 270],
    [62, 350]
  ]
]

/** From the parting to where each of those starts, for when the hat is lifted. */
const CROWN: readonly Strand[] = [
  [
    [191, 119],
    [170, 119],
    [142, 122],
    [131, 136]
  ],
  [
    [191, 106],
    [166, 104],
    [135, 110],
    [126, 136]
  ],
  [
    [191, 93],
    [160, 90],
    [129, 98],
    [121, 136]
  ],
  [
    [191, 80],
    [154, 75],
    [121, 88],
    [116, 136]
  ]
]

/** The left half of the head, from the parting down; the right one is its mirror image. */
const STRANDS: Record<PortraitBraidsProps["layer"], readonly Strand[]> = {
  back: [
    [
      [124, 150],
      [106, 200],
      [102, 260],
      [92, 344]
    ],
    [
      [134, 150],
      [122, 210],
      [120, 270],
      [113, 344]
    ],
    [
      [146, 150],
      [142, 220],
      [140, 280],
      [136, 344]
    ]
  ],
  front: [
    [
      [190, 119],
      [168, 122],
      [144, 138],
      [130, 162],
      [123, 174],
      [120, 184],
      [117, 194]
    ],
    [
      [190, 104],
      [160, 105],
      [128, 126],
      [115, 162],
      [102, 204],
      [98, 280],
      [89, 392],
      [88, 402],
      [87, 411],
      [86, 420]
    ],
    [
      [190, 89],
      [150, 88],
      [112, 112],
      [99, 156],
      [86, 206],
      [80, 290],
      [66, 392],
      [65, 402],
      [64, 411],
      [63, 420]
    ],
    [
      [190, 75],
      [142, 72],
      [98, 98],
      [84, 150],
      [73, 206],
      [66, 270],
      [56, 340]
    ]
  ]
}

const BRAIDS = {
  back: STRANDS.back.map((strand) => braid(strand, 10, 8)),
  front: STRANDS.front.map((strand) => braid(strand, 10, 8)),
  underHat: UNDER_HAT.map((strand) => braid(strand, 10, 8)),
  // Below the hat not a line of it changes, so the hair does not grow when the hat goes up.
  hatOff: UNDER_HAT.map((strand, index) => {
    const hanging = braid(strand, 10, 8)
    const crown = braid(CROWN[index] ?? strand, 10, 8)
    return {
      line: crown.line + hanging.line.replace(/^M[^C]*/, ""),
      zigzag: crown.zigzag + hanging.zigzag
    }
  })
}

export function PortraitBraids({ color, layer, underHat, hatOff }: PortraitBraidsProps) {
  const front = underHat ? "underHat" : hatOff ? "hatOff" : "front"
  const halves = SIDES.map((side) => (
    <g key={side} transform={side}>
      {BRAIDS[layer === "front" ? front : layer].map((strand) => (
        <PortraitBraid key={strand.line} braid={strand} color={color} />
      ))}
    </g>
  ))

  return (
    <>
      {layer === "front" && !underHat && <path d="M200 72V122" stroke={INK} strokeWidth="9" />}
      {halves}
    </>
  )
}
