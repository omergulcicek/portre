import type { ReactNode } from "react"

import { Coffee } from "lucide-react"

import { siteConfig } from "@/config/site.config"

import { FooterProjects } from "@/components/shared/FooterProjects"
import { ViraStackMark } from "@/components/shared/ViraStackMark"
import * as m from "@/paraglide/messages.js"
import { localizeHref } from "@/paraglide/runtime.js"

type SiteFooterProps = {
  /** Stands on the top edge of the footer. */
  children?: ReactNode
}

const linkClass =
  "inline-flex min-h-6 items-center gap-1.5 rounded-sm underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring"

export function SiteFooter({ children }: SiteFooterProps) {
  return (
    <footer className="mt-auto text-sm text-muted-foreground">
      {children}
      <div className="border-t bg-muted/50">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
          <FooterProjects />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-5 text-xs">
            <p className="flex items-center gap-1">
              {m.footer_made_by()}
              <a
                href="https://omergulcicek.com"
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                Ömer Gülçiçek
                <span className="sr-only"> {m.new_tab()}</span>
              </a>
            </p>
            <a
              href={siteConfig.links.buyMeACoffee}
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              <Coffee aria-hidden className="size-3.5" />
              {m.footer_support()}
              <span className="sr-only"> {m.new_tab()}</span>
            </a>
            <a href={localizeHref("/privacy")} className={linkClass}>
              {m.footer_privacy()}
            </a>
            {/* Word order differs between languages: "Built with X" / "X ile geliştirildi". */}
            <p className="flex items-center gap-1 sm:ml-auto">
              {m.footer_built_before()}
              <a
                href="https://virastack.com"
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                <ViraStackMark />
                ViraStack Start
                <span className="sr-only"> {m.new_tab()}</span>
              </a>
              {m.footer_built_after()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
