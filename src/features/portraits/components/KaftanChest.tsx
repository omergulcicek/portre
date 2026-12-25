import { Morph } from "@/features/portraits/components/Morph"
import { SIDES } from "@/features/portraits/constants/drawing.constants"
import { FUR, INK, KAFTAN } from "@/features/portraits/constants/palette.constants"
import { KAFTAN_BUST, kaftanOnBody } from "@/features/portraits/helpers/kaftan-chest"
import type { KaftanShapes } from "@/features/portraits/helpers/kaftan-chest"
import type { Portrait } from "@/features/portraits/types/portrait.types"

export type KaftanChestProps = {
  /** The body it is on. Without one it is on a bust. */
  size?: Pick<Portrait, "height" | "build">
  fullBody?: boolean
  /** On the way between a bust and a full body it turns from one into the other. */
  moving?: boolean
}

/** The shawl of fur and the crossed collar, on the 400 grid. */
export function KaftanChest({ size, fullBody = false, moving = false }: KaftanChestProps) {
  const body = size ? kaftanOnBody(size) : KAFTAN_BUST
  const shape = (name: keyof KaftanShapes, props: { fill: string; [name: string]: unknown }) =>
    moving ? (
      <Morph bust={KAFTAN_BUST[name]} body={body[name]} fullBody={fullBody} {...props} />
    ) : (
      <path d={(fullBody ? body : KAFTAN_BUST)[name]} {...props} />
    )

  return (
    <g stroke={INK} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
      {shape("under", { fill: KAFTAN.collar, strokeWidth: 5.5 })}
      {shape("over", { fill: KAFTAN.collar, strokeWidth: 5.5 })}
      {SIDES.map((side) => (
        <g key={side} transform={side}>
          {shape("fur", { fill: FUR.base })}
          {/* The fur falls in one piece, so there is no line at the hip. */}
          {shape("seam", {
            fill: "none",
            stroke: FUR.base,
            strokeWidth: 11,
            strokeLinecap: "butt"
          })}
          {shape("dark", { fill: "none", stroke: FUR.shade, strokeWidth: 5 })}
          {shape("light", { fill: "none", stroke: FUR.light, strokeWidth: 4 })}
        </g>
      ))}
    </g>
  )
}
