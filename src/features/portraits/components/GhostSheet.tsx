import { Morph } from "@/features/portraits/components/Morph"
import { HEADWEAR_COLORS, INK } from "@/features/portraits/constants/palette.constants"

type Sheet = { sheet: string; shadow: string; folds: string }

type GhostSheetProps = { bust: Sheet; body: Sheet; fullBody: boolean }

const { base, shade } = HEADWEAR_COLORS.white

export function GhostSheet({ bust, body, fullBody }: GhostSheetProps) {
  const shape = (name: keyof Sheet) => ({ bust: bust[name], body: body[name], fullBody })

  return (
    <>
      <Morph {...shape("sheet")} fill={base} />
      <Morph {...shape("shadow")} fill={shade} opacity="0.45" />
      <Morph {...shape("folds")} fill="none" stroke={shade} strokeWidth="5" strokeLinecap="round" />
      <Morph {...shape("sheet")} fill="none" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
    </>
  )
}
