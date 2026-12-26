import { Undo2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import * as m from "@/paraglide/messages.js"

type UndoButtonProps = {
  /** `undefined` while there is nothing to go back to. */
  onUndo: (() => void) | undefined
}

/** Always there, so the buttons next to it do not move under a finger that shuffles. */
export function UndoButton({ onUndo }: UndoButtonProps) {
  return (
    <Button
      size="icon"
      onClick={onUndo}
      disabled={!onUndo}
      // Or the keyboard would lose its place after the last step.
      focusableWhenDisabled
      aria-label={m.studio_undo()}
      title={m.studio_undo()}
      className="size-11 rounded-2xl border-3 border-ink bg-white text-ink shadow-none hover:bg-neutral-100 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background active:bg-neutral-100 max-md:scroll-mt-[calc(var(--mini)+2rem)] dark:border-input dark:bg-background dark:text-foreground dark:hover:bg-accent dark:active:bg-accent data-disabled:pointer-events-none data-disabled:opacity-40"
    >
      <Undo2Icon aria-hidden />
    </Button>
  )
}
