import { CLOTHES_COLORS } from "@/features/portraits/constants/palette.constants"

type PortraitSequinsProps = {
  id: string
  /** The body is drawn in larger units than the bust. */
  scale: number
}

/** Black cloth full of sequins, for a `fill`. */
export function PortraitSequins({ id, scale }: PortraitSequinsProps) {
  return (
    <pattern
      id={id}
      width="12"
      height="12"
      patternUnits="userSpaceOnUse"
      patternTransform={`scale(${scale})`}
    >
      <path d="M0 0H12V12H0Z" fill={CLOTHES_COLORS.black} />
      <circle cx="3" cy="3" r="1.9" fill="#6d6478" />
      <circle cx="9" cy="9" r="1.9" fill="#a9a1b5" />
    </pattern>
  )
}
