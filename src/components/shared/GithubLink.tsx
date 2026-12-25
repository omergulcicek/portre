import { Star } from "lucide-react"
import { cn } from "cn"

import { siteConfig } from "@/config/site.config"

import { useRepoStars } from "@/hooks/use-repo-stars"

import { GithubIcon } from "@/components/shared/GithubIcon"
import { buttonVariants } from "@/components/ui/button"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

/** The repo, with its stars beside the icon once the count is here, also when that is 0. */
export function GithubLink() {
  const stars = useRepoStars()

  return (
    <a
      href={siteConfig.links.github}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        "h-8 w-auto min-w-8 gap-2 px-2"
      )}
    >
      <GithubIcon className="size-4" />
      <span className="sr-only">{m.github_link()}</span>
      {stars !== null ? (
        <span className="flex items-center gap-1 text-sm tabular-nums transition-opacity duration-300 starting:opacity-0">
          <Star aria-hidden className="size-3.5 fill-github-star text-github-star" />
          <span aria-hidden>{stars.toLocaleString(getLocale())}</span>
          <span className="sr-only">, {m.github_stars({ count: stars })}</span>
        </span>
      ) : null}
    </a>
  )
}
