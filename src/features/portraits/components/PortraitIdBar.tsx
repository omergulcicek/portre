import { CheckIcon, CopyIcon } from "lucide-react"

import { siteConfig } from "@/config/site.config"

import { Button } from "@/components/ui/button"
import { SNIPPET_ID } from "@/features/portraits/constants/portre-options.constants"
import { useCopy } from "@/features/portraits/hooks/use-copy"
import { useScrollAfter } from "@/features/portraits/hooks/use-scroll-after"
import * as m from "@/paraglide/messages.js"

type PortraitIdBarProps = {
  id: string
  /** The ID is the name of a ready-made portrait. */
  readyMade: boolean
  /** The ghost has no code worth copying. */
  disabled: boolean
  onCopy?: () => void
}

/** As long as CHEER in reactions.ts: the page moves on when the portrait has cheered. */
const CHEER_TIME = 1300

/** The ID changes with every choice, in plain sight. Copying it leads to the code that uses it. */
export function PortraitIdBar({ id, readyMade, disabled, onCopy }: PortraitIdBarProps) {
  const showCode = useScrollAfter(SNIPPET_ID, CHEER_TIME)
  const { status, copy } = useCopy(() => {
    onCopy?.()
    if (siteConfig.showSnippet) showCode()
  })
  const copied = status === "copied"
  const failed = status === "failed"

  return (
    <div className="flex h-14 min-w-0 flex-1 items-center gap-2 rounded-2xl border bg-muted/50 pr-1.5 pl-3.5">
      {/* On two lines, because half a row is narrow for a long ID. */}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {failed ? (
          <span className="text-xs leading-tight text-destructive">{m.studio_copy_failed()}</span>
        ) : (
          <>
            <span className="truncate text-xs text-muted-foreground">
              {readyMade ? m.studio_ready_id_label() : m.studio_id_label()}
            </span>
            <code translate="no" className="truncate font-mono text-xs font-medium select-all">
              {id}
            </code>
          </>
        )}
      </div>
      <Button
        variant="ghost"
        size="icon"
        disabled={disabled}
        aria-label={copied ? m.snippet_copied() : m.studio_copy_id()}
        onClick={() => void copy(id)}
        className="size-8 rounded-xl text-muted-foreground max-md:scroll-mt-[calc(var(--mini)+2rem)]"
      >
        {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
      </Button>
      <p role="status" className="sr-only">
        {copied && m.snippet_copied()}
        {failed && m.studio_copy_failed()}
      </p>
    </div>
  )
}
