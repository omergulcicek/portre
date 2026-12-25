import type { ReactNode } from "react"

import { INK } from "@/features/portraits/constants/palette.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type CubistFaceProps = {
  /** The `data-prop` of each plane, in the order they come. */
  names: readonly string[]
  height: Portrait["height"]
}

type Plane = {
  /** Its middle on the 400 grid, which it turns and grows around. */
  at: readonly [x: number, y: number]
  drawing: ReactNode
}

const WHITE = "#fbf7ea"
const LIPS = "#c4412f"

/** His own face and cap, broken into flat planes: one eye from the front, and the nose from the side. */
const PLANES: readonly Plane[] = [
  { at: [108, 204], drawing: <path d="M132 170L90 180L96 232L134 236Z" fill="#e08a3c" /> },
  { at: [292, 204], drawing: <path d="M268 170L310 180L302 232L264 236Z" fill="#7fa650" /> },
  {
    at: [158, 220],
    drawing: (
      <>
        <path d="M112 128L204 120L190 212L204 304L156 278L120 226Z" fill="#f2c451" />
        <path d="M120 212L188 212L176 252L150 272L124 238Z" fill="#e98a6b" />
      </>
    )
  },
  {
    at: [246, 214],
    drawing: (
      <>
        <path d="M204 120L292 132L284 226L252 276L204 304L190 212Z" fill="#f6dcae" />
        <path d="M214 122L292 132L288 176L236 182Z" fill="#8fb7d3" />
        <path d="M284 214L252 276L226 292L238 232Z" fill="#8aa858" />
      </>
    )
  },
  {
    at: [152, 190],
    drawing: (
      <>
        <path d="M118 190Q152 158 190 190Q152 220 118 190Z" fill={WHITE} />
        <circle cx="156" cy="189" r="12" fill="#84532f" />
        <path d="M126 166L118 156M144 158L140 146M164 158L166 146" />
      </>
    )
  },
  {
    at: [246, 178],
    drawing: (
      <>
        <path d="M218 186L246 160L276 176L250 200Z" fill={WHITE} />
        <circle cx="244" cy="180" r="10" fill={INK} />
      </>
    )
  },
  {
    at: [196, 200],
    drawing: <path d="M212 150L162 234L186 246L212 240Z" fill="#fbeccb" />
  },
  {
    at: [210, 264],
    drawing: (
      <>
        <path d="M172 258L240 250L214 282Z" fill={LIPS} />
        <path d="M186 261L226 256L211 272Z" fill={WHITE} strokeWidth="4" />
      </>
    )
  },
  {
    at: [208, 108],
    drawing: (
      <>
        <path d="M76 118L98 62L192 40L178 134L98 158Z" fill="#cf4b32" />
        <path d="M192 40L272 62L348 164L318 184L178 134Z" fill="#e3a33a" />
        <path d="M178 134L250 118L348 164L318 184Z" fill="#3f62a3" />
      </>
    )
  }
]

export function CubistFace({ names, height }: CubistFaceProps) {
  return (
    // Back to the 400 grid.
    <g
      transform={`translate(-200 ${-feetLine(height)})`}
      stroke={INK}
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {names.map((name, index) => {
        const plane = PLANES[index]
        if (!plane) return null
        const [x, y] = plane.at
        return (
          <g key={name} transform={`translate(${x} ${y})`}>
            <g data-prop={name} opacity="0">
              <g transform={`translate(${-x} ${-y})`}>{plane.drawing}</g>
            </g>
          </g>
        )
      })}
    </g>
  )
}
