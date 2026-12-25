import { INK } from "@/features/portraits/constants/palette.constants"

/** A red band that frames the forehead, with a horn on each side. */
export function PortraitTiara() {
  return (
    <g stroke={INK} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M200 157L180 143L147 141L136 184L121 152L124 92L152 119L182 118L200 95L218 118L248 119L276 92L279 152L264 184L253 141L220 143Z"
        fill="#c8384a"
      />
      <path
        d="M133 112L134 146L142 131L182 132L200 145L218 132L258 131L266 146L267 112"
        fill="none"
        stroke="#7e1f31"
        strokeWidth="4"
      />
    </g>
  )
}
