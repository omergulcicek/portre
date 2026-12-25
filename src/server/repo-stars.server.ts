import * as z from "zod/mini"

import { siteConfig } from "@/config/site.config"

/** As on gitscout.io. The count changes slowly, and GitHub answers only 60 questions an hour. */
export const STARS_CACHE_SECONDS = 10 * 60

const repoSchema = z.object({ stargazers_count: z.number() })

let cache: { at: number; stars: number | null } | null = null

async function fetchStars() {
  const { pathname } = new URL(siteConfig.links.github)
  const response = await fetch(`https://api.github.com/repos${pathname}`, {
    headers: { accept: "application/vnd.github+json", "user-agent": "portre" },
    signal: AbortSignal.timeout(5000)
  })
  // GitHub hides a private repo, so there is no count until it is public.
  if (response.status === 404) return null
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`)
  return repoSchema.parse(await response.json()).stargazers_count
}

/** The stars of the repo, or null when nobody can see them. The header works without the count. */
export async function readRepoStars() {
  if (cache && Date.now() - cache.at < STARS_CACHE_SECONDS * 1000) return cache.stars

  let stars: number | null
  try {
    stars = await fetchStars()
  } catch (error) {
    console.error("Could not fetch the stars of the repo", error)
    stars = cache?.stars ?? null
  }
  // No answer is kept as well, so a silent GitHub is not asked on every visit.
  cache = { at: Date.now(), stars }
  return stars
}
