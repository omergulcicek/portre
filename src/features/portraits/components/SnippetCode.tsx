import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { highlightCode } from "@/features/portraits/helpers/highlight-code"
import { optionTexts, portreCode } from "@/features/portraits/helpers/portre-code"
import { useCopy } from "@/features/portraits/hooks/use-copy"
import { useTyping } from "@/features/portraits/hooks/use-typing"
import type { PortreOptions, SnippetLanguage } from "@/features/portraits/types/portre.types"
import * as m from "@/paraglide/messages.js"

type SnippetCodeProps = {
  id: string
  options: PortreOptions
  /** Give each language a box of its own, or the options retype themselves from one to the other. */
  language: SnippetLanguage
  /** The heading that names the code. */
  labelledBy: string
  /** Runs after the code is on the clipboard. */
  onCopy?: () => void
}

const COLORS = {
  keyword: "text-rose-700 dark:text-rose-300",
  tag: "text-sky-700 dark:text-sky-300",
  string: "text-emerald-700 dark:text-emerald-300",
  value: "text-amber-700 dark:text-amber-300",
  plain: undefined
}

export function SnippetCode({ id, options, language, labelledBy, onCopy }: SnippetCodeProps) {
  const { status, copy } = useCopy(onCopy)
  const texts = optionTexts(options, language)
  const typed = useTyping(texts)

  return (
    // Side by side, so a long line scrolls next to the button and never under it.
    <div className="relative flex flex-1 rounded-xl border bg-muted/50">
      {/* Focusable, so the keyboard can scroll the long line on a phone-sized screen.  */}
      <pre
        role="group"
        aria-labelledby={labelledBy}
        tabIndex={0}
        className="min-w-0 flex-1 overflow-x-auto rounded-xl p-3 font-mono outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset"
      >
        <code translate="no">
          {highlightCode(portreCode(id, typed, language)).map(({ text, kind }, index) => (
            <span key={index} className={COLORS[kind]}>
              {text}
            </span>
          ))}
        </code>
      </pre>
      <Button
        variant="ghost"
        size="icon"
        aria-label={status === "copied" ? m.snippet_copied() : m.snippet_copy()}
        // All of it, even while the last option is still being typed.
        onClick={() => void copy(portreCode(id, texts, language))}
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
