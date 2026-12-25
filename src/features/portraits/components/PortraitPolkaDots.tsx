import { GALA } from "@/features/portraits/constants/palette.constants"

type PortraitPolkaDotsProps = {
  id: string
  /** The body is drawn in larger units than the bust. */
  scale: number
}

/** Cloth with large dots, for a `fill`. */
export function PortraitPolkaDots({ id, scale }: PortraitPolkaDotsProps) {
  return (
    <pattern
      id={id}
      width="32"
      height="32"
      patternUnits="userSpaceOnUse"
      patternTransform={`scale(${scale})`}
    >
      <path d="M0 0H32V32H0Z" fill={GALA.cloth} />
      <circle cx="8" cy="8" r="5.5" fill={GALA.dot} />
      <circle cx="24" cy="24" r="5.5" fill={GALA.dot} />
    </pattern>
  )
}
