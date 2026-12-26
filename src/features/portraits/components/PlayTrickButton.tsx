import { PlayIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import * as m from "@/paraglide/messages.js"

type PlayTrickButtonProps = {
  onClick: () => void
  /** Runs as soon as a click is likely, to load the files of the trick. */
  onPrepare: () => void
  className?: string
}

/** For a character with a trick of its own. Holding it down starts it too, but that is easy to miss. */
export function PlayTrickButton({ onClick, onPrepare, className }: PlayTrickButtonProps) {
  return (
    <Button
      variant="outline"
      size="icon"
      onClick={onClick}
      onPointerEnter={onPrepare}
      onFocus={onPrepare}
      aria-label={m.studio_play()}
      title={m.studio_play()}
      className={cn("rounded-full", className)}
    >
      <PlayIcon aria-hidden className="fill-current" />
    </Button>
  )
}
