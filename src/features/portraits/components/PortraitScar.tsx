import { SKIN_TONES } from "@/features/portraits/constants/palette.constants"

/** A flash of lightning on the forehead, above the right eye of Harry. */
export function PortraitScar() {
  return (
    <path
      d="M173 134L183 146L172 144L180 157"
      fill="none"
      stroke={SKIN_TONES.honey.shade}
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  )
}
