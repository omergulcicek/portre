import { cn } from "cn"

import { useOnScreen } from "@/hooks/use-on-screen"

import { Portrait } from "@/features/portraits/components/Portrait"
import { BACKGROUND_COLORS } from "@/features/portraits/constants/palette.constants"
import { useLivePortrait } from "@/features/portraits/hooks/use-live-portrait"
import type { Portrait as PortraitData } from "@/features/portraits/types/portrait.types"

type PlacePortraitProps = {
  portrait: PortraitData
  /** Fills the box to its corners, for a place that cuts its photos itself. */
  square?: boolean
  className?: string
}

/**
 * A portrait in one of the examples. It answers the pointer like the big one but is no button: the
 * examples are decoration, so neither the keyboard nor a screen reader stops at it. Off the screen it
 * stands still, and a new choice in the studio costs only one drawing of it.
 */
export function PlacePortrait({ portrait, square = false, className }: PlacePortraitProps) {
  const { frame, face, press } = useLivePortrait<HTMLSpanElement>({ portrait, copies: 0 })
  const onScreen = useOnScreen(frame)

  return (
    <span
      ref={frame}
      {...press}
      style={square ? { backgroundColor: BACKGROUND_COLORS[portrait.background] } : undefined}
      className={cn(
        "block shrink-0 cursor-pointer touch-manipulation select-none [-webkit-touch-callout:none]",
        className
      )}
    >
      <Portrait
        portrait={portrait}
        {...face}
        animated={onScreen}
        bare={square}
        hem
        className="block size-full"
      />
    </span>
  )
}
