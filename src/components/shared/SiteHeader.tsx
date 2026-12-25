import { Link } from "@tanstack/react-router"

import { siteConfig } from "@/config/site.config"

import { getLangParam } from "@/helpers/localized-url"

import { GithubLink } from "@/components/shared/GithubLink"
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher"
import { ThemeToggle } from "@/components/shared/ThemeToggle"

export function SiteHeader() {
  return (
    <header>
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          to="/{-$lang}"
          params={{ lang: getLangParam() }}
          className="flex h-10 items-center rounded-md text-xl font-bold tracking-tight outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          {siteConfig.shortName}
        </Link>
        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          {siteConfig.repoPublic && <GithubLink />}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
