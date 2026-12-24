import { useEffect, useState } from "react"

import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { OPTION_ORDER } from "@/features/portraits/constants/portre-options.constants"
import { optionTexts, portreCode } from "@/features/portraits/helpers/portre-code"
import { useTyping } from "@/features/portraits/hooks/use-typing"
import type { PortreOptions } from "@/features/portraits/types/portre.types"
import * as m from "@/paraglide/messages.js"

type SnippetCodeProps = {
  id: string
  options: PortreOptions
  /** The heading that names the code. */
  labelledBy: string
  /** Runs after the code is on the clipboard. */
  onCopy?: () => void
}

const COPIED_MS = 2000

const KEYWORD = "text-rose-700 dark:text-rose-300"
const COMPONENT = "text-sky-700 dark:text-sky-300"
const STRING = "text-emerald-700 dark:text-emerald-300"
const VALUE = "text-amber-700 dark:text-amber-300"

/** An option as far as it is typed: its name, then the value between its braces. */
function splitOption(text: string) {
  const [name = "", rest] = text.split("={")
  return { name, value: rest?.replace("}", ""), closed: text.endsWith("}") }
}

export function SnippetCode({ id, options, labelledBy, onCopy }: SnippetCodeProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")
  const typed = useTyping(optionTexts(options))

  useEffect(() => {
    if (status !== "copied") return
    const timer = setTimeout(() => setStatus("idle"), COPIED_MS)
    return () => clearTimeout(timer)
  }, [status])

  const copy = async () => {
    try {
      // All of it, even while the last option is still being typed.
      await navigator.clipboard.writeText(portreCode(id, options))
    } catch {
      // No permission, or no clipboard at all outside HTTPS: the message says what to do instead.
      return setStatus("failed")
    }
    setStatus("copied")
    onCopy?.()
  }

  return (
    // Side by side, so a long line scrolls next to the button and never under it.
    <div className="relative flex items-start rounded-xl border bg-muted/50">
      {/* Focusable, so the keyboard can scroll the long line on a phone-sized screen. It has room for
          the ten lines of the longest code, so the page never moves. */}
      <pre
        role="group"
        aria-labelledby={labelledBy}
        tabIndex={0}
        className="min-h-[calc(10lh+1.5rem)] min-w-0 flex-1 overflow-x-auto rounded-xl p-3 font-mono text-xs leading-normal outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset md:leading-relaxed"
      >
        <code translate="no">
          <span className={KEYWORD}>import</span>
          {" { "}
          <span className={COMPONENT}>Portre</span>
          {" } "}
          <span className={KEYWORD}>from</span> <span className={STRING}>"portre"</span>
          {"\n\n<"}
          <span className={COMPONENT}>Portre</span>
          {"\n  id="}
          <span className={STRING}>"{id}"</span>
          {OPTION_ORDER.filter((name) => typed[name]).map((option) => {
            const { name, value, closed } = splitOption(typed[option])
            return (
              <span key={option}>
                {`\n  ${name}`}
                {value !== undefined && (
                  <>
                    {"={"}
                    <span className={VALUE}>{value}</span>
                    {closed && "}"}
                  </>
                )}
              </span>
            )
          })}
          {"\n/>"}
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
      <p
        role="status"
        className={
          status === "failed"
            ? // Below the box: it asks to select the code, so it must not cover it.
              "absolute inset-x-0 top-full pt-0.5 text-xs text-destructive"
            : "sr-only"
        }
      >
        {status === "copied" && m.snippet_copied()}
        {status === "failed" && m.snippet_copy_failed()}
      </p>
    </div>
  )
}
