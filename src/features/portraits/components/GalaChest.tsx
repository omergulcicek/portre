import type { KaftanChestProps } from "@/features/portraits/components/KaftanChest"
import { Morph } from "@/features/portraits/components/Morph"
import { SIDES } from "@/features/portraits/constants/drawing.constants"
import { GALA, INK } from "@/features/portraits/constants/palette.constants"
import { GALA_BUST, galaOnBody } from "@/features/portraits/helpers/gala-chest"

type GalaChestProps = KaftanChestProps & { skin: string }

/** Bare shoulders between the two halves of a dotted shawl, with rows of stones, on the 400 grid. */
export function GalaChest({ size, fullBody = false, moving = false, skin }: GalaChestProps) {
  const body = size ? galaOnBody(size) : GALA_BUST
  const shape = (name: keyof typeof GALA_BUST, props: { fill: string; [name: string]: unknown }) =>
    moving ? (
      <Morph bust={GALA_BUST[name]} body={body[name]} fullBody={fullBody} {...props} />
    ) : (
      <path d={(fullBody ? body : GALA_BUST)[name]} {...props} />
    )

  return (
    <g stroke={INK} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
      {/* The neck goes on into it without a line. */}
      {shape("skin", { fill: skin, stroke: "none" })}
      {shape("line", { fill: "none" })}
      {shape("bodice", { fill: GALA.cloth })}
      {SIDES.map((side) => (
        <g key={side} transform={side}>
          {shape("shawl", { fill: GALA.cloth })}
          {shape("fold", { fill: "none", stroke: GALA.fold, strokeWidth: 5 })}
          {shape("dots", { fill: GALA.dot, stroke: "none" })}
        </g>
      ))}
      {shape("crystals", { fill: GALA.crystal, strokeWidth: 4 })}
      {shape("stones", { fill: GALA.stone, strokeWidth: 4 })}
    </g>
  )
}
