import { Star } from "lucide-react"
import { cn } from "cn"

import { siteConfig } from "@/config/site.config"

import { useRepoStars } from "@/hooks/use-repo-stars"

import { buttonVariants } from "@/components/ui/button"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

/** The star in the header, with the count beside it once it is here, also when that is 0. */
export function GithubStarButton() {
  const stars = useRepoStars()

  return (
    <a
      href={siteConfig.links.github}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({ variant: "ghost", size: "sm" }),
        "group px-2 text-muted-foreground has-[>svg]:px-2"
      )}
    >
      <span className="sr-only">{m.github_star_link()}</span>
      <Star
        aria-hidden
        className="size-3.5 fill-github-star text-github-star transition-[rotate,scale] duration-300 ease-out motion-safe:group-hover:scale-115 motion-safe:group-hover:rotate-72"
      />
      {/* An invisible "0" keeps the place of the count, so the header does not move. */}
      <span aria-hidden className={cn("min-w-[1ch] tabular-nums", stars === null && "invisible")}>
        {stars === null ? "0" : stars.toLocaleString(getLocale())}
      </span>
      {stars !== null ? (
        <span className="sr-only">, {m.github_stars({ count: stars })}</span>
      ) : null}
      <span className="sr-only"> {m.new_tab()}</span>
    </a>
  )
}
