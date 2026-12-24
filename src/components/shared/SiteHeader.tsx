import { Link } from "@tanstack/react-router"
import { cn } from "cn"

import { siteConfig } from "@/config/site.config"

import { getLangParam } from "@/helpers/localized-url"

import { GithubIcon } from "@/components/shared/GithubIcon"
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher"
import { Logo } from "@/components/shared/Logo"
import { ThemeToggle } from "@/components/shared/ThemeToggle"
import { buttonVariants } from "@/components/ui/button"
import * as m from "@/paraglide/messages.js"

export function SiteHeader() {
  return (
    <header>
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          to="/{-$lang}"
          params={{ lang: getLangParam() }}
          className="flex items-center gap-2 rounded-md font-semibold tracking-tight outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <Logo className="size-10" />
          {siteConfig.shortName}
        </Link>
        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={m.github_link()}
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-8")}
          >
            <GithubIcon className="size-4" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
