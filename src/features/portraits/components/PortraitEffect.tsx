import { PortraitBubble } from "@/features/portraits/components/PortraitBubble"
import { PortraitConfetti } from "@/features/portraits/components/PortraitConfetti"
import { PortraitPop } from "@/features/portraits/components/PortraitPop"
import type { Effect } from "@/features/portraits/types/portrait.types"

type PortraitEffectProps = {
  effect: Effect | undefined
}

/** What comes and goes in front of the character, on the same 400 grid. */
export function PortraitEffect({ effect }: PortraitEffectProps) {
  switch (effect?.name) {
    case "bubble":
      return <PortraitBubble />
    case "bubbleShrink":
      return <PortraitBubble shrinkFrom={effect.size} />
    case "pop":
      return <PortraitPop size={effect.size} />
    case "confetti":
      return <PortraitConfetti />
    default:
      return null
  }
}
