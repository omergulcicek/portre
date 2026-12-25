import { HEADWEAR_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import { fitHat } from "@/features/portraits/helpers/fit-hat"
import type { HatFit, Portrait } from "@/features/portraits/types/portrait.types"

export type PortraitCostumeHatProps = {
  headwear: Portrait["headwear"]
  color: Portrait["headwearColor"]
  fit: HatFit
}

/** Weathered leather. The chosen color goes to the bandana under it. */
const LEATHER = { base: "#6f4a35", shade: "#a97a55" }

/** Gray and worn from the road. The chosen color goes to the band. */
const WOOL = { base: "#989dab", shade: "#6d7283" }

/** Dark iron. The chosen color goes to the engraved band and the edges. */
const IRON = { base: "#75656a", shade: "#a3949a" }

const WIZARD_CONE =
  "M122 122C136 84 158 44 186 24C206 8 234 4 262 18C246 22 240 32 246 48C254 72 266 94 278 122Z"

const WIZARD_BRIM =
  "M30 138C60 112 110 98 200 98C290 98 340 112 370 138C376 146 368 152 358 149C310 130 260 124 200 124C140 124 90 130 42 149C32 152 24 146 30 138Z"

const GOLD = "#f5bd42"

/** The tip hangs over to the other side. */
const STARRY_CONE =
  "M118 124C130 92 142 66 152 46C142 46 130 52 118 64C116 40 134 14 164 8C200 2 226 24 244 54C258 78 272 100 282 124Z"

const STARRY_BRIM =
  "M58 140C88 114 130 102 200 102C270 102 312 114 342 140C348 148 340 154 330 151C290 133 250 127 200 127C150 127 110 133 70 151C60 154 52 148 58 140Z"

/** A large star and a small one. */
const STARS =
  "M222 58L226 68L237 69L229 76L231 87L222 81L213 87L215 76L207 69L218 68ZM182 24L184 29L190 30L186 34L187 40L182 37L177 40L178 34L174 30L180 29Z"

/** The hats that only ready-made portraits wear. */
export function PortraitCostumeHat({ headwear, color, fit }: PortraitCostumeHatProps) {
  const { base, shade } = HEADWEAR_COLORS[color]
  const line = {
    stroke: INK,
    strokeWidth: 7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const
  }
  const fold = { ...line, fill: "none", stroke: shade, strokeWidth: 6 }

  switch (headwear) {
    case "pirate":
      return (
        <g>
          <path
            d={fitHat(
              "M106 152C102 126 110 106 120 98L280 98C290 106 298 126 294 152C240 131 160 131 106 152Z",
              fit
            )}
            fill={base}
            {...line}
          />
          <path
            d={fitHat("M122 126C134 121 148 118 162 116M278 126C266 121 252 118 238 116", fit)}
            {...fold}
            strokeWidth="5"
          />
          <path
            d={fitHat("M138 84C140 46 166 26 200 26C234 26 260 46 262 84Z", fit)}
            fill={LEATHER.base}
            {...line}
          />
          <path
            d={fitHat(
              "M42 116C62 88 88 58 124 50C156 44 182 58 200 76C218 58 244 44 276 50C312 58 338 88 358 116C363 125 356 130 347 127C300 110 240 112 200 126C160 112 100 110 53 127C44 130 37 125 42 116Z",
              fit
            )}
            fill={LEATHER.base}
            {...line}
          />
          <path
            d={fitHat(
              "M68 106C86 84 104 70 128 65C156 60 180 72 200 92C220 72 244 60 272 65C296 70 314 84 332 106",
              fit
            )}
            {...fold}
            stroke={LEATHER.shade}
            strokeWidth="5"
          />
        </g>
      )
    case "horned":
      return (
        <g>
          {[
            "M244 96C288 92 306 58 294 8C334 40 342 104 280 128Z",
            "M156 96C112 92 94 58 106 8C66 40 58 104 120 128Z"
          ].map((horn) => (
            <path key={horn} d={fitHat(horn, fit)} fill={base} {...line} />
          ))}
          <path
            d={fitHat("M304 44C312 72 302 94 282 106M96 44C88 72 98 94 118 106", fit)}
            {...fold}
            strokeWidth="5"
          />
          <path
            d={fitHat(
              "M105 158C94 88 138 46 200 46C262 46 306 88 295 158C276 142 250 132 228 131L200 156L172 131C150 132 124 142 105 158Z",
              fit
            )}
            fill={base}
            {...line}
          />
          <path
            d={fitHat(
              "M200 50L200 118M118 128C138 112 160 108 178 110L200 132L222 110C240 108 262 112 282 128",
              fit
            )}
            {...fold}
          />
        </g>
      )
    case "dwarven":
      return (
        <g>
          {[
            "M101 136L139 144L136 196L128 236L106 226Q94 180 101 136Z",
            "M299 136L261 144L264 196L272 236L294 226Q306 180 299 136Z"
          ].map((guard) => (
            <path key={guard} d={fitHat(guard, fit)} fill={IRON.base} {...line} />
          ))}
          <path d={fitHat("M112 214L126 220M288 214L274 220", fit)} {...fold} stroke={base} />
          <path
            d={fitHat("M102 136C94 74 142 38 200 38C258 38 306 74 298 136Z", fit)}
            fill={IRON.base}
            {...line}
          />
          <path
            d={fitHat("M132 104C136 80 148 66 164 58M268 104C264 80 252 66 236 58", fit)}
            {...fold}
            stroke={IRON.shade}
          />
          <path
            d={fitHat("M96 118C160 100 240 100 304 118L301 152C240 134 160 134 99 152Z", fit)}
            fill={base}
            {...line}
          />
          <path
            d={fitHat(
              "M114 132L124 123L134 128L144 119L154 125L164 117M236 117L246 125L256 119L266 128L276 123L286 132",
              fit
            )}
            {...fold}
            strokeWidth="5"
          />
          <path d={fitHat("M188 44L212 44L218 122L200 160L182 122Z", fit)} fill={base} {...line} />
          <path
            d={fitHat("M200 60L200 96M192 120L200 134L208 120", fit)}
            {...fold}
            strokeWidth="5"
          />
        </g>
      )
    case "wizard":
      return (
        <g>
          <path d={fitHat(WIZARD_CONE, fit)} fill={WOOL.base} {...line} />
          <path
            d={fitHat("M246 48C232 54 222 56 208 54M254 72C234 84 208 88 184 80", fit)}
            {...fold}
            stroke={WOOL.shade}
          />
          <path
            d={fitHat("M124 116C160 100 240 100 276 116L270 98C234 86 166 86 131 98Z", fit)}
            fill={base}
            {...line}
            strokeWidth="5"
          />
          <path d={fitHat(WIZARD_BRIM, fit)} fill={WOOL.base} {...line} />
          <path
            d={fitHat("M70 128C110 114 150 110 200 110C250 110 290 114 330 128", fit)}
            {...fold}
            stroke={WOOL.shade}
            strokeWidth="5"
          />
        </g>
      )
    case "starry":
      return (
        <g>
          <path d={fitHat(STARRY_CONE, fit)} fill={base} {...line} />
          <path
            d={fitHat("M152 46C164 54 176 56 188 54M140 76C160 86 184 86 204 78", fit)}
            {...fold}
            strokeWidth="5"
          />
          <path
            d={fitHat(STARS, fit)}
            fill={GOLD}
            stroke={GOLD}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d={fitHat(STARRY_BRIM, fit)} fill={base} {...line} />
          <path
            d={fitHat("M88 132C122 117 160 113 200 113C240 113 278 117 312 132", fit)}
            {...fold}
            stroke={GOLD}
            strokeWidth="5"
          />
        </g>
      )
    default:
      return null
  }
}
