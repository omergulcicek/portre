import type { ReactNode } from "react"

import { INK } from "@/features/portraits/constants/palette.constants"

type TrickTopHatProps = {
  /** Comes out of the opening, which is 50 above the hand. */
  children: ReactNode
}

/** A top hat held upside down on an open hand, with something between its back and its front. */
export function TrickTopHat({ children }: TrickTopHatProps) {
  const line = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const }

  return (
    <>
      <g data-prop="hat" opacity="0">
        <ellipse cy="-52" rx="56" ry="13" fill="#3a3444" {...line} />
        <ellipse cy="-52" rx="37" ry="7" fill={INK} />
      </g>
      {children}
      <g data-prop="hat" opacity="0">
        <path
          d="M-56 -52C-56 -44 -30 -39 0 -39C30 -39 56 -44 56 -52C50 -48 38 -45.5 36 -45.5C20 -43 -20 -43 -36 -45.5C-38 -45.5 -50 -48 -56 -52Z"
          fill="#3a3444"
          {...line}
        />
        <path d="M-37 -44C-20 -39 20 -39 37 -44L32 0C20 6 -20 6 -32 0Z" fill="#3a3444" {...line} />
        <path d="M-36 -37C-20 -31 20 -31 36 -37L35 -26C20 -20 -20 -20 -35 -26Z" fill="#e2574c" />
      </g>
    </>
  )
}
