import type { PortreOptions } from "@/features/portraits/types/portre.types"

export const DEFAULT_OPTIONS: PortreOptions = {
  popOut: false,
  size: 160,
  followPointer: true,
  blink: true,
  reactions: true,
  animated: true
}

/** The order they are written in, on the page and in the code. */
export const OPTION_ORDER = [
  "popOut",
  "size",
  "animated",
  "followPointer",
  "blink",
  "reactions"
] as const satisfies readonly (keyof PortreOptions)[]

/** Without animation these change nothing, so they can not be chosen and are not in the code. */
export const NEED_ANIMATION: readonly (keyof PortreOptions)[] = [
  "followPointer",
  "blink",
  "reactions"
]

/** The last one is as large as the example gets, see the stage in PortraitSnippet. */
export const EXAMPLE_SIZES = [64, 160, 240] as const
