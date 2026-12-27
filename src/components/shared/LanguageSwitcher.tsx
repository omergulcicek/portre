import { useLocation } from "@tanstack/react-router"
import { LanguagesIcon } from "lucide-react"
import { cn } from "cn"

import { buttonVariants } from "@/components/ui/button"
import * as m from "@/paraglide/messages.js"
import { getLocale, localizeHref } from "@/paraglide/runtime.js"

export function LanguageSwitcher() {
  const href = useLocation({ select: (location) => location.href })
  const target = getLocale() === "tr" ? "en" : "tr"
  const code = target.toUpperCase()

  // A plain link loads a new document, so the server HTML and the URL agree on the language.
  return (
    <a
      href={localizeHref(href, { locale: target })}
      hrefLang={target}
      aria-label={`${code}: ${m.language_switch()}`}
      className={cn(
        buttonVariants({ variant: "ghost", size: "sm" }),
        "px-2 text-muted-foreground has-[>svg]:px-2"
      )}
    >
      <LanguagesIcon aria-hidden />
      {code}
    </a>
  )
}
