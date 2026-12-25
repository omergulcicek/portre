import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useCopy } from "@/features/portraits/hooks/use-copy"
import * as m from "@/paraglide/messages.js"

type CopyIdButtonProps = {
  id: string
  /** The ghost has no code worth copying. */
  disabled: boolean
  onCopy?: () => void
}

/** Copies the code of the portrait alone, for a site that asks for it. */
export function CopyIdButton({ id, disabled, onCopy }: CopyIdButtonProps) {
  const { status, copy } = useCopy(onCopy)
  const copied = status === "copied"

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={() => void copy(id)}
        className="-my-2 text-muted-foreground max-md:scroll-mt-[calc(var(--mini)+2rem)]"
      >
        {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
        {/* Messages take the place of the label, so nothing moves. */}
        {copied
          ? m.snippet_copied()
          : status === "failed"
            ? m.studio_copy_failed()
            : m.studio_copy_id()}
      </Button>
      <p role="status" className="sr-only">
        {copied && m.snippet_copied()}
        {status === "failed" && m.studio_copy_failed()}
      </p>
    </>
  )
}
