import { useId } from "react"

import { CheckIcon, SparklesIcon } from "lucide-react"

import { trackEvent } from "@/lib/analytics"

import { Button } from "@/components/ui/button"
import { LOOK_EXAMPLE, lookList } from "@/features/portraits/helpers/portrait-look"
import { useCopy } from "@/features/portraits/hooks/use-copy"
import * as m from "@/paraglide/messages.js"
import { getLocale, localizeHref } from "@/paraglide/runtime.js"

/** Not the address of this page: the link is opened from the chat with an AI, where localhost means nothing. */
const SITE = "https://portre.io"

/** The photo goes to the AI of the visitor, which answers with a link in words. Nothing is uploaded here. */
export function PortraitFromPhoto() {
  const titleId = useId()
  const { status, copy } = useCopy(() => trackEvent("prompt_copy"))
  const copied = status === "copied"
  const prompt = () =>
    m.photo_prompt({
      options: lookList(),
      example: `${new URL(localizeHref("/", { locale: getLocale() }), SITE).href}?look=${LOOK_EXAMPLE}`
    })

  return (
    <section aria-labelledby={titleId} className="mx-auto w-full max-w-5xl px-4 sm:px-6">
      <div className="flex flex-col gap-x-10 gap-y-5 border-t pt-8 pb-12 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <h2 id={titleId} className="font-semibold tracking-tight">
            {m.photo_title()}
          </h2>
          <p className="mt-1 text-sm text-balance text-muted-foreground">{m.photo_description()}</p>
        </div>
        <div className="relative shrink-0">
          <Button
            variant="outline"
            size="lg"
            onClick={() => void copy(prompt())}
            className="h-11 rounded-2xl font-semibold max-sm:w-full"
          >
            {copied ? <CheckIcon aria-hidden /> : <SparklesIcon aria-hidden />}
            {copied ? m.photo_copied() : m.photo_copy()}
          </Button>
          <p
            role="status"
            className={
              status === "failed"
                ? "absolute inset-x-0 top-full pt-1 text-center text-xs text-destructive"
                : "sr-only"
            }
          >
            {copied && m.photo_copied()}
            {status === "failed" && m.photo_copy_failed()}
          </p>
        </div>
      </div>
    </section>
  )
}
