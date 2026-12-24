import { PortraitBraids } from "@/features/portraits/components/PortraitBraids"
import { PortraitBuzz } from "@/features/portraits/components/PortraitBuzz"
import { PortraitLocks } from "@/features/portraits/components/PortraitLocks"
import { PortraitSideSwept } from "@/features/portraits/components/PortraitSideSwept"
import { PortraitSpiky } from "@/features/portraits/components/PortraitSpiky"
import { HAIR_COLORS, INK, OFF_WHITE } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PortraitHairProps = {
  hair: Portrait["hair"]
  color: Portrait["hairColor"]
  /** Long styles need a part behind the head and one in front of it. */
  layer: "back" | "front"
  /** Under a hat, hair that stands up or is tied high has to go somewhere else. */
  underHat: boolean
  /** How full of air the cheeks are, from 0 to 1. */
  cheeks: number
}

type Circle = readonly [x: number, y: number, r: number]

const CURLS = [
  [122, 172, 21],
  [116, 138, 25],
  [134, 104, 28],
  [168, 82, 30],
  [208, 76, 31],
  [246, 90, 29],
  [276, 118, 27],
  [283, 152, 23],
  [276, 180, 17],
  [160, 122, 22],
  [196, 116, 23],
  [218, 100, 20],
  [232, 122, 21],
  [254, 136, 18]
] as const satisfies readonly Circle[]

/** Small even bumps around one big round shape, where the curly style is loose and uneven. */
const AFRO: readonly Circle[] = [
  ...Array.from({ length: 17 }, (_, index): Circle => {
    const angle = ((158 + index * 14) * Math.PI) / 180
    return [Math.round(200 + 96 * Math.cos(angle)), Math.round(130 + 82 * Math.sin(angle)), 17]
  }),
  ...([
    [200, 84, 46],
    [156, 98, 40],
    [244, 98, 40],
    [124, 130, 28],
    [276, 130, 28],
    [118, 160, 20],
    [282, 160, 20],
    [116, 180, 15],
    [284, 180, 15],
    [146, 132, 16],
    [172, 124, 16],
    [200, 122, 16],
    [228, 124, 16],
    [254, 132, 16]
  ] as const)
]

const AFRO_TEXTURE =
  "M150 78Q158 70 166 78M200 62Q208 54 216 62M240 84Q248 76 256 84M116 122Q124 114 132 122M176 102Q184 94 192 102M218 108Q226 100 234 108M272 126Q280 118 288 126"

/** What is left of the round styles under a hat. */
const AFRO_UNDER_HAT: readonly Circle[] = [
  [110, 166, 17],
  [97, 184, 18],
  [94, 204, 18],
  [102, 223, 16],
  [116, 232, 12],
  [290, 166, 17],
  [303, 184, 18],
  [306, 204, 18],
  [298, 223, 16],
  [284, 232, 12]
]

const CURLS_UNDER_HAT: readonly Circle[] = [
  [118, 164, 17],
  [110, 181, 15],
  [122, 189, 11],
  [282, 164, 17],
  [291, 179, 15],
  [279, 190, 11]
]

const BACK: Partial<Record<Portrait["hair"], string>> = {
  long: "M200 80C140 80 113 124 113 190C112 240 100 285 88 318C118 340 158 336 172 326L228 326C242 336 282 340 312 318C300 285 288 240 287 190C287 124 260 80 200 80Z",
  ponytail:
    "M164 88C150 32 84 34 62 88C48 126 66 166 48 226C78 230 100 200 97 160C95 126 108 108 138 100Z",
  lowPonytail:
    "M212 252C230 252 246 258 261 269C290 268 312 290 312 316C312 334 306 346 300 362H272C270 340 268 306 243 291L212 284Z",
  bob: "M200 80C140 80 112 124 111 190C104 225 98 250 100 268C122 290 160 286 172 278L228 278C240 286 278 290 300 268C302 250 290 225 289 190C288 124 260 80 200 80Z"
}

const BACK_UNDER_HAT: Partial<Record<Portrait["hair"], string>> = {
  bun: "M282 284A27 27 0 1 1 228 284A27 27 0 1 1 282 284Z",
  ponytail: "M180 256C134 236 88 252 81 298C78 322 84 338 98 352L142 338C134 318 146 300 180 290Z"
}

const TIES: Partial<Record<Portrait["hair"], string>> = {
  ponytail: "translate(144 76) rotate(38)",
  lowPonytail: "translate(252 280) rotate(38)"
}

const TIES_UNDER_HAT: Partial<Record<Portrait["hair"], string>> = {
  ponytail: "translate(147 269) rotate(-12)"
}

const SIDEBURNS =
  "M119 188C113 170 111 150 114 128H137C135 150 129 170 119 188ZM281 188C287 170 289 150 286 128H263C265 150 271 170 281 188Z"

/** These hairlines would peek out as a thin sliver under the edge of a hat, so only the sides stay. */
const FRONT_UNDER_HAT: Partial<Record<Portrait["hair"], string>> = {
  short: SIDEBURNS,
  spiky: SIDEBURNS,
  lowPonytail: SIDEBURNS,
  bob: "M116 206C111 178 110 152 113 128H137C136 158 128 184 116 206ZM284 206C289 178 290 152 287 128H263C264 158 272 184 284 206Z"
}

const FRONT: Partial<Record<Portrait["hair"], string>> = {
  short:
    "M118 188C104 122 128 84 164 78C178 58 236 58 256 82C290 92 296 138 282 188C276 172 272 160 264 148C228 152 190 144 168 122C160 142 136 152 118 188Z",
  long: "M116 200C104 116 146 68 200 68C254 68 296 116 284 200C280 160 254 126 204 108C176 130 130 146 116 200Z",
  bun: "M119 186C106 114 146 72 200 72C254 72 294 114 281 186C274 144 244 120 200 120C156 120 126 144 119 186Z",
  ponytail:
    "M281 188C296 114 254 70 200 70C146 70 104 114 119 188C122 152 144 124 186 118C228 116 268 144 281 188Z",
  lowPonytail:
    "M116 192C98 124 144 80 200 80C256 80 302 124 284 192C281 172 275 158 266 147C255 140 247 128 243 115C230 108 214 107 200 110C186 107 170 108 157 115C153 128 145 140 134 147C125 158 119 172 116 192Z",
  bob: "M116 206C102 116 146 68 200 68C254 68 298 116 284 206C282 178 276 158 266 143C226 149 180 138 156 112C150 144 122 160 116 206Z"
}

/** A few combed strands, so a large plain shape reads as hair. */
const STRANDS: Partial<Record<Portrait["hair"], string>> = {
  short: "M188 106C206 118 232 122 252 118M184 88C200 80 222 80 236 88",
  curly:
    "M128 118Q136 110 146 116M162 92Q170 82 182 88M206 92Q216 84 226 92M246 108Q256 102 263 111M118 150Q124 144 132 149",
  bob: "M176 100C196 116 226 122 250 118M142 110C132 122 126 136 124 152",
  bun: "M172 108C152 114 138 126 130 142M228 108C248 114 262 126 270 142",
  long: "M176 100C154 110 138 124 128 144M228 98C246 106 260 120 270 140",
  ponytail: "M250 128C232 104 204 90 174 86M204 118C188 106 170 98 154 96",
  lowPonytail: "M127 144C129 120 146 102 170 94M273 144C271 120 254 102 230 94"
}

export function PortraitHair({ hair, color, layer, underHat, cheeks }: PortraitHairProps) {
  const style = {
    fill: HAIR_COLORS[color],
    stroke: INK,
    strokeWidth: 7,
    strokeLinejoin: "round" as const
  }

  if (hair === "braids") return <PortraitBraids color={color} layer={layer} underHat={underHat} />
  if (hair === "sideSwept") return <PortraitSideSwept color={color} layer={layer} />
  if (hair === "buzz") return layer === "front" && <PortraitBuzz color={color} />
  if (hair === "spiky" && !underHat) return layer === "front" && <PortraitSpiky color={color} />
  if (hair === "wavy" || hair === "extraLong") {
    return <PortraitLocks hair={hair} color={color} layer={layer} cheeks={cheeks} />
  }

  // Outlined circles under plain ones: only the outer edge of the whole shape keeps its line.
  const cloud = (circles: readonly Circle[]) => (
    <g>
      {circles.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} {...style} strokeWidth={14} />
      ))}
      {circles.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={style.fill} />
      ))}
    </g>
  )

  if (layer === "back") {
    if (underHat && hair === "afro") return cloud(AFRO_UNDER_HAT)
    if (!underHat && hair === "bun") return <circle cx="200" cy="56" r="32" {...style} />
    const shape = (underHat && BACK_UNDER_HAT[hair]) || BACK[hair]
    const tie = (underHat && TIES_UNDER_HAT[hair]) || TIES[hair]
    return (
      <>
        {shape && <path d={shape} {...style} />}
        {hair === "lowPonytail" && (
          <path
            d="M276 288C290 296 295 310 294 330"
            fill="none"
            stroke={INK}
            strokeOpacity="0.4"
            strokeWidth="5"
            strokeLinecap="round"
          />
        )}
        {tie && (
          <rect
            x="-9"
            y="-20"
            width="18"
            height="40"
            rx="8"
            transform={tie}
            {...style}
            fill={OFF_WHITE}
            strokeWidth="6"
          />
        )}
      </>
    )
  }

  if (hair === "curly" && underHat) return cloud(CURLS_UNDER_HAT)
  if (hair === "afro" && !underHat) {
    return (
      <>
        {cloud(AFRO)}
        <path
          d={AFRO_TEXTURE}
          fill="none"
          stroke={INK}
          strokeOpacity="0.3"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </>
    )
  }

  const front = (underHat && FRONT_UNDER_HAT[hair]) || FRONT[hair]

  return (
    <>
      {hair === "curly" && cloud(CURLS)}
      {front && <path d={front} {...style} />}
      {STRANDS[hair] && !underHat && (
        <path
          d={STRANDS[hair]}
          fill="none"
          stroke={INK}
          strokeOpacity="0.4"
          strokeWidth="5"
          strokeLinecap="round"
        />
      )}
    </>
  )
}
