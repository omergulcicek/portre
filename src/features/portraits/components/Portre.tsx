import { useEffect } from "react"

import { cn } from "cn"

import { useOnScreen } from "@/hooks/use-on-screen"

import { PortraitOrGhost } from "@/features/portraits/components/PortraitOrGhost"
import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"
import { decodePortrait } from "@/features/portraits/helpers/portrait-code"
import { warnUnknownCode } from "@/features/portraits/helpers/warn-unknown-code"
import { useLivePortrait } from "@/features/portraits/hooks/use-live-portrait"
import type { PortreProps } from "@/features/portraits/types/portre.types"

type LivePortreProps = PortreProps & {
  /** Only for this site: goes up by one every time the code is copied, and the portrait cheers. */
  copies?: number
}

/** The component of the npm package: a live portrait from its code, or a ghost when nobody has it. */
export function Portre({
  id,
  title,
  popOut = DEFAULT_OPTIONS.popOut,
  size = DEFAULT_OPTIONS.size,
  followPointer = DEFAULT_OPTIONS.followPointer,
  blink = DEFAULT_OPTIONS.blink,
  reactions = DEFAULT_OPTIONS.reactions,
  animated = DEFAULT_OPTIONS.animated,
  copies = 0
}: LivePortreProps) {
  const portrait = decodePortrait(id)
  const { frame, face, press } = useLivePortrait<HTMLSpanElement>({
    portrait,
    copies,
    reactions,
    animated
  })
  const onScreen = useOnScreen(frame)
  const answers = animated && reactions
  const unknown = portrait === null

  useEffect(() => {
    if (unknown) warnUnknownCode(id)
  }, [unknown, id])

  return (
    <span
      ref={frame}
      style={{ width: size, height: size }}
      className={cn(
        "relative inline-block",
        animated &&
          "transition-[width,height] duration-[420ms] ease-in-out motion-reduce:transition-none"
      )}
    >
      <PortraitOrGhost
        portrait={portrait}
        {...face}
        animated={animated}
        blink={blink && onScreen}
        followPointer={followPointer && onScreen}
        frame={popOut ? "popOut" : "closed"}
        hem
        // The button has the name when there is one.
        title={answers ? undefined : title}
        className="block size-full"
      />
      {/* On top of the drawing, not around it: it comes and goes, and the drawing stays the same. */}
      {answers && (
        <button
          type="button"
          aria-label={title}
          {...press}
          className="absolute inset-0 cursor-pointer touch-manipulation rounded-portrait-0 outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-4 focus-visible:ring-ring"
        />
      )}
    </span>
  )
}
