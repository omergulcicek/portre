import { SKIN_TONES } from "@/features/portraits/constants/palette.constants"

/** A flash of lightning on the forehead. */
export function PortraitScar() {
  return (
    <path
      d="M212 142L198 161H211L201 179"
      fill="none"
      stroke={SKIN_TONES.honey.shade}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  )
}
