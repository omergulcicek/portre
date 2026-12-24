import type { Frame } from "@/features/portraits/constants/frames.constants"
import { INK } from "@/features/portraits/constants/palette.constants"
import { lowerEdge } from "@/features/portraits/helpers/frame-edge"

type PortraitHemProps = {
  frame: Frame
  gradientId: string
}

/** The thin line along the lower edge, where something white would run into a white page. */
export function PortraitHem({ frame, gradientId }: PortraitHemProps) {
  const bottom = frame.y + frame.height

  return (
    <>
      {/* It fades out where the shoulders end, the background needs no line. */}
      <linearGradient
        id={gradientId}
        gradientUnits="userSpaceOnUse"
        x1="0"
        x2="0"
        y1={bottom - frame.radius * 0.25}
        y2={bottom - frame.radius * 0.05}
      >
        <stop stopColor={INK} stopOpacity="0" />
        <stop offset="1" stopColor={INK} stopOpacity="0.2" />
      </linearGradient>
      <path d={lowerEdge(frame)} fill="none" stroke={`url(#${gradientId})`} strokeWidth="4" />
    </>
  )
}
