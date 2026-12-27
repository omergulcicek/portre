import { useOnScreen } from "@/hooks/use-on-screen"

import { PortraitGhost } from "@/features/portraits/components/PortraitGhost"
import { useLivePortrait } from "@/features/portraits/hooks/use-live-portrait"
import * as m from "@/paraglide/messages.js"

/** The ghost of a page that nobody has. It follows the pointer and answers clicks, like any portrait. */
export function LostGhost() {
  const { frame, face, press } = useLivePortrait<HTMLButtonElement>({ portrait: null, copies: 0 })
  const onScreen = useOnScreen(frame)

  return (
    <button
      ref={frame}
      type="button"
      {...press}
      className="relative block w-56 cursor-pointer touch-manipulation rounded-[25%] outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-4 focus-visible:ring-ring"
    >
      <PortraitGhost {...face} animated={onScreen} title={m.ghost_label()} className="w-full" />
    </button>
  )
}
