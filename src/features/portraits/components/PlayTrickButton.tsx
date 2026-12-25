import { PlayIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import * as m from "@/paraglide/messages.js"

type PlayTrickButtonProps = {
  onClick: () => void
  /** Runs as soon as a click is likely, to load the files of the trick. */
  onPrepare: () => void
}

/** For a character with a trick of its own. Holding it down starts it too, but that is easy to miss. */
export function PlayTrickButton({ onClick, onPrepare }: PlayTrickButtonProps) {
  return (
    <Button
      size="icon"
      onClick={onClick}
      onPointerEnter={onPrepare}
      onFocus={onPrepare}
      aria-label={m.studio_play()}
      title={m.studio_play()}
      className="size-11 rounded-2xl border-3 border-ink bg-white text-ink shadow-none hover:bg-neutral-100 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background active:bg-neutral-100 max-md:scroll-mt-[calc(var(--mini)+2rem)] dark:border-input dark:bg-background dark:text-foreground dark:hover:bg-accent dark:active:bg-accent"
    >
      <PlayIcon aria-hidden className="fill-current" />
    </Button>
  )
}
