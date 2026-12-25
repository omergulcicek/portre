import { SparklesIcon } from "lucide-react"

import * as m from "@/paraglide/messages.js"

type ShowOffButtonProps = {
  onClick: () => void
}

/**
 * On the stage beside the character, so it moves nothing. It is at the middle of the side, away from
 * the round corners. On the small portrait of a scrolled phone there is no room for it.
 */
export function ShowOffButton({ onClick }: ShowOffButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={m.studio_show_off()}
      title={m.studio_show_off()}
      className="pointer-events-auto absolute top-1/2 right-[4%] hidden size-11 -translate-y-1/2 cursor-pointer touch-manipulation items-center justify-center rounded-full border-2 border-ink bg-white text-ink outline-none hover:bg-white/80 focus-visible:ring-3 focus-visible:ring-ring active:bg-white/70 @[11rem]:flex"
    >
      <SparklesIcon aria-hidden className="size-5" />
    </button>
  )
}
