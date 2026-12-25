import { GOWN } from "@/features/portraits/constants/palette.constants"

type PortraitPleatsProps = {
  id: string
  /** The body is drawn in larger units than the bust. */
  scale: number
}

/** Dark cloth in fine folds, for a `fill`. */
export function PortraitPleats({ id, scale }: PortraitPleatsProps) {
  return (
    <pattern
      id={id}
      width="14"
      height="14"
      patternUnits="userSpaceOnUse"
      patternTransform={`scale(${scale})`}
    >
      <path d="M0 0H14V14H0Z" fill={GOWN.cloth} />
      <path d="M7 0V14" stroke={GOWN.fold} strokeOpacity="0.55" strokeWidth="2" />
    </pattern>
  )
}
