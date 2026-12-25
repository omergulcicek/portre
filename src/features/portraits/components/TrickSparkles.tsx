import { INK } from "@/features/portraits/constants/palette.constants"

type TrickSparklesProps = {
  /** The `data-prop` of each. */
  names: readonly string[]
}

export function TrickSparkles({ names }: TrickSparklesProps) {
  return names.map((name) => (
    <path
      key={name}
      data-prop={name}
      opacity="0"
      d="M0 -18Q3 -3 18 0Q3 3 0 18Q-3 3 -18 0Q-3 -3 0 -18Z"
      fill="#f6bf45"
      stroke={INK}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  ))
}
