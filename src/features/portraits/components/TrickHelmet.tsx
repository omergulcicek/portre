import { Shapes } from "@/features/portraits/components/Shapes"
import { INK } from "@/features/portraits/constants/palette.constants"
import {
  FACEPLATE,
  FACEPLATE_EYES,
  HELMET
} from "@/features/portraits/constants/trick-shapes.constants"

const CLIP = "trick-helmet"

/** Closes around the head from below. Then the plate comes down over the face, and its eyes light up. */
export function TrickHelmet() {
  return (
    <g stroke={INK} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
      <clipPath id={CLIP}>
        <path data-prop="suit-helmet" style={{ scale: "0 0" }} d="M-120 0H120V-100H-120Z" />
      </clipPath>
      <g clipPath={`url(#${CLIP})`}>
        <Shapes shapes={HELMET} />
      </g>
      <g data-prop="suit-plate" opacity="0">
        <Shapes shapes={FACEPLATE} />
      </g>
      <g data-prop="suit-eyes" opacity="0">
        <Shapes shapes={FACEPLATE_EYES} />
      </g>
    </g>
  )
}
