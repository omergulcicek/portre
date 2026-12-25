import { Star } from "lucide-react"

import { siteConfig } from "@/config/site.config"

import { useRepoStars } from "@/hooks/use-repo-stars"

import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

/** A calm invitation to star the repo, with the count once it is here, also when that is 0. */
export function GithubStarLink() {
  const stars = useRepoStars()

  return (
    <a
      href={siteConfig.links.github}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex min-h-6 items-center gap-1.5 rounded-sm text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring"
    >
      {m.github_star_link()}
      <Star
        aria-hidden
        className="size-3.5 fill-github-star text-github-star transition-[rotate,scale] duration-300 ease-out motion-safe:group-hover:scale-115 motion-safe:group-hover:rotate-72"
      />
      {stars !== null ? (
        <>
          <span
            aria-hidden
            className="tabular-nums transition-opacity duration-300 starting:opacity-0"
          >
            {stars.toLocaleString(getLocale())}
          </span>
          <span className="sr-only">, {m.github_stars({ count: stars })}</span>
        </>
      ) : null}
      <span className="sr-only"> {m.new_tab()}</span>
    </a>
  )
}
