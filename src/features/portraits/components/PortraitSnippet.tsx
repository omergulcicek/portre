import { useEffect, useId, useState } from "react"

import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { decodePortrait, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import * as m from "@/paraglide/messages.js"

type PortraitSnippetProps = {
  code: string | undefined
  /** Runs after the code is on the clipboard. */
  onCopy?: () => void
}

const COPIED_MS = 2000

const KEYWORD = "text-rose-700 dark:text-rose-300"
const COMPONENT = "text-sky-700 dark:text-sky-300"
const STRING = "text-emerald-700 dark:text-emerald-300"

export function PortraitSnippet({ code, onCopy }: PortraitSnippetProps) {
  const titleId = useId()
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")

  // Old, broken and missing codes all come out as the code of the portrait on screen.
  const id = encodePortrait(decodePortrait(code))

  useEffect(() => {
    if (status !== "copied") return
    const timer = setTimeout(() => setStatus("idle"), COPIED_MS)
    return () => clearTimeout(timer)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        `import { Portre } from "portre"\n\n<Portre id="${id}" />`
      )
    } catch {
      // No permission, or no clipboard at all outside HTTPS: the message says what to do instead.
      return setStatus("failed")
    }
    setStatus("copied")
    onCopy?.()
  }

  return (
    <section aria-labelledby={titleId} className="mx-auto w-full max-w-5xl px-4 sm:px-6">
      {/* The columns of the studio above, so the code lines up with the tabs. */}
      <div className="grid gap-4 border-t pt-8 pb-12 md:grid-cols-2 md:gap-14">
        <div className="flex flex-col gap-1">
          <h2 id={titleId} className="font-semibold tracking-tight">
            {m.snippet_title()}
          </h2>
          <p className="text-sm text-muted-foreground">{m.snippet_description()}</p>
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          {/* Side by side, so a long line scrolls next to the button and never under it. */}
          <div className="flex items-start rounded-xl border bg-muted/50">
            {/* Focusable, so the keyboard can scroll the long line on a phone-sized screen. */}
            <pre
              role="group"
              aria-labelledby={titleId}
              tabIndex={0}
              className="min-w-0 flex-1 overflow-x-auto rounded-xl p-3 font-mono text-xs leading-relaxed outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset"
            >
              <code translate="no">
                <span className={KEYWORD}>import</span>
                {" { "}
                <span className={COMPONENT}>Portre</span>
                {" } "}
                <span className={KEYWORD}>from</span> <span className={STRING}>"portre"</span>
                {"\n\n<"}
                <span className={COMPONENT}>Portre</span>
                {" id="}
                <span className={STRING}>"{id}"</span>
                {" />"}
              </code>
            </pre>
            <Button
              variant="ghost"
              size="icon"
              aria-label={status === "copied" ? m.snippet_copied() : m.snippet_copy()}
              onClick={() => void copy()}
              className="m-1 size-8 text-muted-foreground"
            >
              {status === "copied" ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
            </Button>
          </div>
          <p role="status" className={status === "failed" ? "text-sm text-destructive" : "sr-only"}>
            {status === "copied" && m.snippet_copied()}
            {status === "failed" && m.snippet_copy_failed()}
          </p>
        </div>
      </div>
    </section>
  )
}
