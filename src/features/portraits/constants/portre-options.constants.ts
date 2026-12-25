import type { PortreOptions, SnippetLanguage } from "@/features/portraits/types/portre.types"

export const DEFAULT_OPTIONS: PortreOptions = {
  popOut: false,
  fullBody: false,
  size: 160,
  followPointer: true,
  blink: true,
  reactions: true,
  animated: true
}

/** The order they are written in, on the page and in the code. */
export const OPTION_ORDER = [
  "popOut",
  "fullBody",
  "size",
  "animated",
  "followPointer",
  "blink",
  "reactions"
] as const satisfies readonly (keyof PortreOptions)[]

/** The tabs of the code, in the order of the page. */
export const SNIPPET_LANGUAGES = [
  { id: "react", label: "React" },
  { id: "vue", label: "Vue" },
  { id: "html", label: "HTML" }
] as const satisfies readonly { id: SnippetLanguage; label: string }[]

/** The section with the code, for links to it. */
export const SNIPPET_ID = "use"

export const INSTALL_COMMAND = "npm install portre"

/** The last one is as large as the example gets, see the stage in PortraitSnippet. */
export const EXAMPLE_SIZES = [64, 160, 240] as const
