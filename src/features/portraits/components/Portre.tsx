import { useEffect } from "react"

import { cn } from "cn"

import { useOnScreen } from "@/hooks/use-on-screen"

import { PortraitOrGhost } from "@/features/portraits/components/PortraitOrGhost"
import { BRAND_ID } from "@/features/portraits/constants/brand.constants"
import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"
import { decodePortrait } from "@/features/portraits/helpers/portrait-code"
import { portraitTitle } from "@/features/portraits/helpers/portrait-title"
import { portreWidth } from "@/features/portraits/helpers/portre-width"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import { warnUnknownCode } from "@/features/portraits/helpers/warn-unknown-code"
import { useLivePortrait } from "@/features/portraits/hooks/use-live-portrait"
import { useTricks } from "@/features/portraits/hooks/use-tricks"
import type { PortreProps } from "@/features/portraits/types/portre.types"

type LivePortreProps = PortreProps & {
  /** Only for this site: goes up by one every time the code is copied, and the portrait cheers. */
  copies?: number
}

/** The component of the npm package: a live portrait from its code, or a ghost when nobody has it. */
export function Portre({
  id,
  title: ownTitle,
  popOut = DEFAULT_OPTIONS.popOut,
  fullBody = DEFAULT_OPTIONS.fullBody,
  size = DEFAULT_OPTIONS.size,
  followPointer = DEFAULT_OPTIONS.followPointer,
  blink = DEFAULT_OPTIONS.blink,
  reactions = DEFAULT_OPTIONS.reactions,
  animated = DEFAULT_OPTIONS.animated,
  copies = 0
}: LivePortreProps) {
  const portrait = decodePortrait(id)
  const title = portraitTitle(portrait, ownTitle)
  // Its file is loaded when somebody holds the character down for the first time.
  const powerful = Boolean(portrait?.character && getWardrobe()?.powers[portrait.character])
  const { frame, face, press } = useLivePortrait<HTMLSpanElement>({
    portrait,
    copies,
    reactions,
    animated,
    onPower: powerful ? () => tricks.power() : undefined,
    onPrepare: powerful ? () => tricks.prepare() : undefined,
    powerOnClick: fullBody
  })
  const onScreen = useOnScreen(frame)
  const tricks = useTricks(frame, portrait, { active: fullBody, onScreen })
  const answers = animated && reactions
  const brand = id === BRAND_ID
  const unknown = portrait === null && !brand
  // Nobody can say what a button without a name does, so it is only for the pointer then.
  const Press = title ? "button" : "span"

  useEffect(() => {
    if (unknown) warnUnknownCode(id)
  }, [unknown, id])

  return (
    <span
      ref={frame}
      style={{ width: portreWidth(size, fullBody), height: size }}
      className={cn(
        "relative inline-block",
        animated &&
          "transition-[width,height] duration-[520ms] ease-frame motion-reduce:transition-none"
      )}
    >
      <PortraitOrGhost
        portrait={portrait}
        brand={brand}
        {...face}
        animated={animated}
        blink={blink && onScreen}
        followPointer={followPointer && onScreen}
        frame={popOut ? "popOut" : "closed"}
        {...((fullBody || tricks.powered) && tricks.drawing)}
        fullBody={fullBody || tricks.whole}
        square={!fullBody && (tricks.half ? "half" : tricks.whole)}
        hem
        // The button has the name when there is one.
        title={answers ? undefined : title}
        className="block size-full"
      />
      {/* On top of the drawing, not around it: it comes and goes, and the drawing stays the same. */}
      {answers && (
        <Press
          {...(title ? { type: "button", "aria-label": title } : { "aria-hidden": true })}
          {...press}
          style={fullBody ? { borderRadius: "16.7% / 10%" } : undefined}
          className="absolute inset-0 cursor-pointer touch-manipulation rounded-portrait-0 outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-4 focus-visible:ring-ring"
        />
      )}
    </span>
  )
}
