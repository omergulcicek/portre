import { KAFTAN } from "@/features/portraits/constants/palette.constants"

export type KaftanCloakProps = { half: number; shoulder: number }

/** Behind the body, from the shoulders to the ground, with a golden border. */
export function KaftanCloak({ half, shoulder }: KaftanCloakProps) {
  const side = (inset: number, sign: 1 | -1) =>
    `${sign * (half + 3 - inset)} ${shoulder + 8}Q${sign * (half + 6 - inset)} ${shoulder / 2} ${sign * (half + 12 - inset)} ${-1 - inset * 0.7}`
  const outline = (inset: number) =>
    `M${side(inset, -1)}Q0 ${-2 - inset} ${half + 12 - inset} ${-1 - inset * 0.7}Q${half + 6 - inset} ${shoulder / 2} ${half + 3 - inset} ${shoulder + 8}`

  return (
    <>
      <path d={`${outline(0)}L${half - 2} ${shoulder + 1}H${2 - half}Z`} fill={KAFTAN.cloak} />
      <path d={outline(1.7)} fill="none" stroke={KAFTAN.gold} strokeWidth="1" />
      <path
        d={`M${half + 3.6} ${shoulder / 2}Q${half + 4.4} -14 ${half + 6.4} -5M${-half - 3.6} ${shoulder / 2}Q${-half - 4.4} -14 ${-half - 6.4} -5`}
        fill="none"
        strokeOpacity="0.4"
        strokeWidth="0.9"
      />
    </>
  )
}
