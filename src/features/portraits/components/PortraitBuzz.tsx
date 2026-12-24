import { HAIR_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitBuzzProps = {
  color: Portrait["hairColor"]
}

/** The skull itself: hair this short adds no volume to the head. */
const SKULL = "M125 186C122 126 155 92 200 92C245 92 278 126 275 186"

/** Back along the sideburns, the temples and the forehead, first where the hair is dense, then where it ends. */
const DENSE =
  "L266 184C266 172 264 163 259 156C257 146 252 139 243 134C230 127 215 129 200 129C185 129 170 127 157 134C148 139 143 146 141 156C136 163 134 172 134 184Z"

const THIN =
  "L261 190C262 177 260 169 254 161C253 152 248 146 240 141C229 134 215 135.5 200 135.5C185 135.5 171 134 160 141C152 146 147 152 146 161C140 169 138 177 139 190Z"

const TEXTURE =
  "M150 126L152 123M164 113L166 110M181 104L183 101M200 101V98M219 104L217 101M236 113L234 110M250 126L248 123M172 122L174 119M190 116L191 113M210 116L209 113M228 122L226 119M262 142L261 139M138 142L139 139M133 160V157M267 160V157"

/** A shadow of hair: the skin shows through, and only the skull has a line. */
export function PortraitBuzz({ color }: PortraitBuzzProps) {
  const fill = HAIR_COLORS[color]
  const line = {
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const
  }

  return (
    <>
      <path d={SKULL + THIN} fill={fill} opacity="0.45" />
      <path d={SKULL + DENSE} fill={fill} opacity="0.8" />
      <path d={TEXTURE} {...line} stroke={INK} strokeOpacity="0.25" strokeWidth="3" />
      <path d={SKULL} {...line} stroke={INK} strokeWidth="7" />
    </>
  )
}
