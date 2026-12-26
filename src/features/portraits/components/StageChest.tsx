import type { KaftanChestProps } from "@/features/portraits/components/KaftanChest"
import { Morph } from "@/features/portraits/components/Morph"
import { SIDES } from "@/features/portraits/constants/drawing.constants"
import { INK, STAGE } from "@/features/portraits/constants/palette.constants"
import { STAGE_BUST, stageOnBody } from "@/features/portraits/helpers/stage-jacket"

/** A red jacket with stones on the shoulders and falling sequins, over a black collar, on the 400 grid. */
export function StageChest({ size, fullBody = false, moving = false }: KaftanChestProps) {
  const body = size ? stageOnBody(size) : STAGE_BUST
  const shape = (
    name: keyof typeof STAGE_BUST,
    props: { fill: string; [name: string]: unknown }
  ) =>
    moving ? (
      <Morph bust={STAGE_BUST[name]} body={body[name]} fullBody={fullBody} {...props} />
    ) : (
      <path d={(fullBody ? body : STAGE_BUST)[name]} {...props} />
    )

  return (
    <g stroke={INK} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
      {shape("collar", { fill: STAGE.sleeve })}
      {shape("ribs", { fill: "none", stroke: STAGE.rib, strokeWidth: 4 })}
      {SIDES.map((side) => (
        <g key={side} transform={side}>
          {shape("front", { fill: STAGE.cloth })}
          {shape("sequins", {
            fill: "none",
            stroke: STAGE.sequin,
            strokeWidth: 5,
            strokeDasharray: "0 8"
          })}
          {shape("yoke", { fill: STAGE.yoke })}
          {shape("blue", { fill: STAGE.blue, strokeWidth: 3.5 })}
          {shape("green", { fill: STAGE.green, strokeWidth: 3.5 })}
          {shape("crystal", { fill: STAGE.sequin, strokeWidth: 3 })}
          {shape("lapel", { fill: STAGE.lapel })}
        </g>
      ))}
      {shape("beads", { fill: STAGE.crystal, strokeWidth: 3 })}
      {shape("drops", { fill: STAGE.crystal, strokeWidth: 3 })}
      {shape("flowers", { fill: STAGE.gold, strokeWidth: 3 })}
    </g>
  )
}
