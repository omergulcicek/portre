import { KAFTAN } from "@/features/portraits/constants/palette.constants"

type PortraitBrocadeProps = {
  id: string
  /** The body is drawn in larger units than the bust. */
  scale: number
}

const PALMETTE =
  "M0 -14C8 -8 10 -1 6 5C4 9 1 10 0 14C-1 10 -4 9 -6 5C-10 -1 -8 -8 0 -14ZM0 -7C-3 -3 -3 1 0 5C3 1 3 -3 0 -7Z"

/** Crimson silk with golden palmettes, for a `fill`. */
export function PortraitBrocade({ id, scale }: PortraitBrocadeProps) {
  return (
    <pattern
      id={id}
      width="34"
      height="48"
      patternUnits="userSpaceOnUse"
      patternTransform={`scale(${scale})`}
    >
      <path d="M0 0H34V48H0Z" fill={KAFTAN.silk} />
      <g fill={KAFTAN.gold} fillRule="evenodd">
        <path d={PALMETTE} transform="translate(8.5 13) scale(0.72)" />
        <path d={PALMETTE} transform="translate(25.5 37) scale(0.72)" />
        <circle cx="25.5" cy="13" r="1.7" />
        <circle cx="8.5" cy="37" r="1.7" />
      </g>
    </pattern>
  )
}
