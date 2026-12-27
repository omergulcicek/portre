import { Link } from "@tanstack/react-router"

import { siteConfig } from "@/config/site.config"

import { getLangParam } from "@/helpers/localized-url"

import { GithubStarButton } from "@/components/shared/GithubStarButton"
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher"
import { ThemeToggle } from "@/components/shared/ThemeToggle"

export function SiteHeader() {
  return (
    <header>
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          to="/{-$lang}"
          params={{ lang: getLangParam() }}
          className="group flex h-10 items-center gap-2.5 rounded-md text-xl font-bold tracking-tight outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <img
            src="/logo.svg?v=10"
            alt=""
            width={32}
            height={32}
            className="size-8 transition-[rotate] duration-300 ease-out motion-safe:group-hover:-rotate-6"
          />
          {siteConfig.shortName}
        </Link>
        <div className="flex items-center gap-1">
          {siteConfig.repoPublic && <GithubStarButton />}
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
