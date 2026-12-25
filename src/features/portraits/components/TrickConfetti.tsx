import { INK } from "@/features/portraits/constants/palette.constants"

const COLORS = ["#f6bf45", "#e2574c", "#fbf8f2", "#8f76c4", "#2fb8b3", "#f08fae"]
const SHAPES = ["M-8 -5L8 -5L8 5L-8 5Z", "M0 -9L8 6L-8 6Z", "M-6 0A6 6 0 1 1 6 0A6 6 0 1 1 -6 0Z"]

type TrickConfettiProps = {
  /** The `data-prop` of each piece. */
  names: readonly string[]
}

export function TrickConfetti({ names }: TrickConfettiProps) {
  return names.map((name, index) => (
    <path
      key={name}
      data-prop={name}
      opacity="0"
      d={SHAPES[index % SHAPES.length]}
      fill={COLORS[index % COLORS.length]}
      stroke={INK}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  ))
}
