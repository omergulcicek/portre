import type { KaftanChestProps } from "@/features/portraits/components/KaftanChest"
import { Morph } from "@/features/portraits/components/Morph"
import { GOWN, INK } from "@/features/portraits/constants/palette.constants"
import { GOWN_BUST, gownOnBody } from "@/features/portraits/helpers/gown-chest"

type GownChestProps = KaftanChestProps & { skin: string }

/** A low round neckline with a golden border, and the edge of a veil, on the 400 grid. */
export function GownChest({ size, fullBody = false, moving = false, skin }: GownChestProps) {
  const body = size ? gownOnBody(size) : GOWN_BUST
  const shape = (name: keyof typeof GOWN_BUST, props: { fill: string; [name: string]: unknown }) =>
    moving ? (
      <Morph bust={GOWN_BUST[name]} body={body[name]} fullBody={fullBody} {...props} />
    ) : (
      <path d={(fullBody ? body : GOWN_BUST)[name]} {...props} />
    )

  return (
    <g stroke={INK} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
      {shape("fold", { fill: "none", stroke: GOWN.fold })}
      {shape("trim", { fill: GOWN.trim })}
      {/* The neck goes on into it without a line. */}
      {shape("skin", { fill: skin, stroke: "none" })}
      {shape("edge", { fill: "none" })}
    </g>
  )
}
