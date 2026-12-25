import type { CSSProperties } from "react"

import { PortraitScarf } from "@/features/portraits/components/PortraitScarf"
import { HEADWEAR_COLORS, INK } from "@/features/portraits/constants/palette.constants"
import { fitHat } from "@/features/portraits/helpers/fit-hat"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { HatFit, Portrait } from "@/features/portraits/types/portrait.types"

type PortraitHeadwearProps = {
  headwear: Portrait["headwear"]
  color: Portrait["headwearColor"]
  fit: HatFit
  /** How full of air the cheeks are, from 0 to 1. */
  cheeks: number
}

/** The edge of a bonnet lies on the head itself, so only the fabric behind it follows the hair. */
const BONNETS: Record<HatFit, string> = {
  skull:
    "M117 184C101 166 99 132 115 107C133 80 166 69 200 69C234 69 267 80 285 107C301 132 299 166 283 184C278 146 250 126 200 126C150 126 122 146 117 184Z",
  regular:
    "M117 184C97 164 93 124 109 96C126 66 162 53 200 53C238 53 274 66 291 96C307 124 303 164 283 184C278 146 250 126 200 126C150 126 122 146 117 184Z",
  full: "M117 184C90 160 84 116 104 84C124 54 162 43 200 43C238 43 276 54 296 84C316 116 310 160 283 184C278 146 250 126 200 126C150 126 122 146 117 184Z"
}

const BONNET_TWIST: Record<HatFit, string> = {
  skull: "M200 111C187 104 176 90 177 72",
  regular: "M200 111C186 102 173 82 175 56",
  full: "M200 110C184 98 170 78 172 46"
}

/** The folds run from the twist towards the edge and have to end inside the fabric. */
const BONNET_FOLDS: Record<HatFit, string> = {
  skull:
    "M117 125C124 108 138 95 157 87M283 125C276 108 256 92 226 83M247 113C236 104 222 97 206 92",
  regular:
    "M117 132C121 111 136 92 158 79M133 143C140 124 152 107 170 96M285 130C279 104 259 81 230 66M268 143C260 120 236 94 206 79",
  full: "M110 131C116 107 132 86 155 74M128 143C134 120 149 103 168 93M292 129C286 101 262 76 232 60M276 143C264 118 239 91 206 74"
}

/** The felt cap inside a turban: always burgundy, so it stands out from red cloth as well. */
const KAVUK = { base: "#8c2437", shade: "#651527" }

/** Straw keeps its own color, and the chosen one goes to the ribbon. */
const STRAW = { base: "#f4c653", shade: "#c08a2c" }

/** The tassel of a fez is always black, a little darker than the black felt. */
const TASSEL_THREAD = "#4d4356"

export function PortraitHeadwear({ headwear, color, fit, cheeks }: PortraitHeadwearProps) {
  const { base, shade } = HEADWEAR_COLORS[color]
  const line = {
    stroke: INK,
    strokeWidth: 7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const
  }
  const fold = { ...line, fill: "none", stroke: shade, strokeWidth: 6 }

  // The tassel hangs from the end of its cord.
  const [x, y] = fitHat("M266 62", fit).slice(1).split(" ")
  const tassel = { transformOrigin: `${x}px ${y}px`, "--sway": 0.8 } as CSSProperties

  switch (headwear) {
    // A hood is more than a hat, see PortraitHood.
    case "none":
    case "hood":
      return null
    case "headscarf":
      return <PortraitScarf color={color} cheeks={cheeks} />
    case "beanie":
      return (
        <g>
          <path
            d={fitHat("M108 136C100 78 142 42 200 42C258 42 300 78 292 136Z", fit)}
            fill={base}
            {...line}
          />
          <path
            d={fitHat(
              "M140 104C142 84 150 70 162 60M180 98C180 80 184 66 190 56M220 98C220 80 216 66 210 56M260 104C258 84 250 70 238 60",
              fit
            )}
            {...fold}
          />
          <path
            d={fitHat(
              "M112 106C166 86 234 86 288 106Q298 110 299 122L301 142Q301 155 289 152C232 134 168 134 111 152Q99 155 99 142L101 122Q102 110 112 106Z",
              fit
            )}
            fill={base}
            {...line}
          />
          <path
            d={fitHat(
              "M124 120L122 134M149 111L148 127M174 107L174 123M200 106L200 122M226 107L226 123M251 111L252 127M276 120L278 134",
              fit
            )}
            {...fold}
          />
        </g>
      )
    case "cap":
      return (
        <g>
          <path
            d={fitHat(
              "M101 146C93 82 138 44 200 44C262 44 307 82 299 146C240 122 160 122 101 146Z",
              fit
            )}
            fill={base}
            {...line}
          />
          <path
            d={fitHat(
              "M200 48L200 104M150 60C136 78 130 98 130 122M250 60C264 78 270 98 270 122",
              fit
            )}
            {...fold}
          />
          {/* A line with round ends inside a wider one: the button on top keeps its size. */}
          <path d={fitHat("M194 43L206 43", fit)} {...line} strokeWidth="18" />
          <path d={fitHat("M194 43L206 43", fit)} {...line} stroke={base} strokeWidth="6" />
          <path
            d={fitHat(
              "M113 130C138 100 262 100 287 130C302 142 302 156 287 154C234 136 166 136 113 154C98 156 98 142 113 130Z",
              fit
            )}
            fill={shade}
            {...line}
          />
        </g>
      )
    case "flatCap":
      return (
        <g>
          <path
            d={fitHat(
              "M101 149C80 130 86 106 122 90C168 70 236 68 280 87C314 101 322 128 299 149C240 126 160 126 101 149Z",
              fit
            )}
            fill={base}
            {...line}
          />
          <path
            d={fitHat("M108 125C114 110 134 99 164 94M292 125C286 110 266 99 236 93", fit)}
            {...fold}
          />
          <path
            d={fitHat(
              "M130 126C166 108 234 108 270 126C284 140 282 152 268 149C226 137 174 137 132 149C118 152 116 140 130 126Z",
              fit
            )}
            fill={shade}
            {...line}
          />
        </g>
      )
    case "bucket":
      return (
        <g>
          <path
            d={fitHat(
              "M113 116L124 60Q127 47 142 45C180 40 220 40 258 45Q273 47 276 60L287 116Z",
              fit
            )}
            fill={base}
            {...line}
          />
          <path
            d={fitHat(
              "M114 104C166 90 234 90 286 104C302 118 316 136 325 153Q329 165 316 161C240 137 160 137 84 161Q71 165 75 153C84 136 98 118 114 104Z",
              fit
            )}
            fill={base}
            {...line}
          />
          <path
            d={fitHat("M107 122C166 105 234 105 293 122M97 139C164 119 236 119 303 139", fit)}
            {...fold}
            strokeWidth="4"
          />
        </g>
      )
    case "fedora":
      return (
        <g>
          <path
            d={fitHat(
              "M112 116C108 78 120 46 148 40C168 36 186 42 200 52C214 42 232 36 252 40C280 46 292 78 288 116Z",
              fit
            )}
            fill={base}
            {...line}
          />
          <path
            d={fitHat("M200 53C197 61 197 67 199 73M150 56C141 62 136 70 134 79", fit)}
            {...fold}
          />
          <path
            d={fitHat(
              "M112 116C111 106 112 98 114 90C168 75 232 75 286 90C288 98 289 106 288 116Z",
              fit
            )}
            fill={shade}
            {...line}
          />
          <path
            d={fitHat(
              "M110 113C166 98 234 98 290 113C316 119 334 128 339 140Q341 154 325 153C244 132 156 132 75 153Q59 154 61 140C66 128 84 119 110 113Z",
              fit
            )}
            fill={base}
            {...line}
          />
        </g>
      )
    case "straw":
      return (
        <g>
          <path
            d={fitHat(
              "M110 118C108 72 124 42 156 40C184 35 216 35 244 40C276 42 292 72 290 118Z",
              fit
            )}
            fill={STRAW.base}
            {...line}
          />
          <path
            d={fitHat("M136 74C162 60 238 60 264 74M150 56C174 48 226 48 250 56", fit)}
            {...fold}
            strokeDasharray="11 13"
            stroke={STRAW.shade}
            strokeWidth="5"
          />
          <path
            d={fitHat(
              "M110 118C109 106 110 96 113 87C168 71 232 71 287 87C290 96 291 106 290 118Z",
              fit
            )}
            fill={base}
            {...line}
          />
          <path
            d={fitHat(
              "M108 114C164 97 236 97 292 114C330 121 356 133 361 145Q363 160 345 158C250 135 150 135 55 158Q37 160 39 145C44 133 70 121 108 114Z",
              fit
            )}
            fill={STRAW.base}
            {...line}
          />
          <path
            d={fitHat("M66 143C150 108 250 108 334 143M112 140C160 125 240 125 288 140", fit)}
            {...fold}
            strokeDasharray="14 15"
            stroke={STRAW.shade}
            strokeWidth="5"
          />
        </g>
      )
    case "pirate":
    case "horned":
    case "dwarven":
    case "wizard":
    case "starry":
      return getWardrobe()?.headwear({ headwear, color, fit })
    case "bonnet":
      return (
        <g>
          <path d={BONNETS[fit]} fill={base} {...line} />
          <path d={BONNET_FOLDS[fit]} {...fold} />
          <path d={BONNET_TWIST[fit]} fill="none" {...line} />
          <path
            d="M117 184C122 146 150 126 200 126C250 126 278 146 283 184Q290 176 291 164C281 129 250 110 200 110C150 110 119 129 109 164Q110 176 117 184Z"
            fill={shade}
            {...line}
          />
        </g>
      )
    case "turban":
      return (
        <g>
          <path
            d={fitHat("M156 70C158 38 176 24 200 24C224 24 242 38 244 70Z", fit)}
            fill={KAVUK.base}
            {...line}
          />
          <path
            d={fitHat("M181 32C178 40 177 46 177 54M219 32C222 40 223 46 223 54", fit)}
            {...fold}
            stroke={KAVUK.shade}
          />
          <path
            d={fitHat(
              "M106 152C82 144 68 122 75 98C85 66 136 48 200 48C264 48 315 66 325 98C332 122 318 144 294 152C240 130 160 130 106 152Z",
              fit
            )}
            fill={base}
            {...line}
          />
          <path
            d={fitHat(
              "M88 120C122 98 164 90 204 94M100 138C140 114 190 106 240 114M308 128C286 100 252 80 212 68M314 104C298 86 272 72 246 65",
              fit
            )}
            {...fold}
          />
          {/* The end of the cloth, crossing over the rounds below it. */}
          <path d={fitHat("M274 141C250 108 202 82 118 74", fit)} fill="none" {...line} />
        </g>
      )
    case "fez":
      return (
        <g>
          <path
            d={fitHat(
              "M103 150L128 42C129 37 133 34 138 34C178 29 222 29 262 34C267 34 271 37 272 42L297 150C240 128 160 128 103 150Z",
              fit
            )}
            fill={base}
            {...line}
          />
          <path d={fitHat("M126 122L140 58", fit)} {...fold} />
          {/* The cord leaves the top edge along its own line, so it never cuts into the felt. */}
          <path d={fitHat("M225 30.9C246 31.9 265 38 266 62", fit)} fill="none" {...line} />
          <g className="portrait-swing-left" style={tassel}>
            <path
              d={fitHat("M260 66L272 66L279 112Q267 118 255 112Z", fit)}
              fill={INK}
              {...line}
              strokeWidth="5"
            />
            <path
              d={fitHat("M263 80L261 106M269 80L272 106", fit)}
              {...fold}
              stroke={TASSEL_THREAD}
              strokeWidth="3"
            />
            <path
              d={fitHat("M260 71L272 71", fit)}
              {...fold}
              stroke={TASSEL_THREAD}
              strokeWidth="4"
            />
          </g>
        </g>
      )
  }
}
