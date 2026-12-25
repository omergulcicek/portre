import { createServerFn } from "@tanstack/react-start"
import { setResponseHeader } from "@tanstack/react-start/server"

import { readRepoStars, STARS_CACHE_SECONDS } from "@/server/repo-stars.server"

const STALE_SECONDS = 24 * 60 * 60

/** One answer for everyone: a CDN keeps it as long as the server does, and shows it while it gets a new one. */
export const getRepoStars = createServerFn({ method: "GET" }).handler(() => {
  setResponseHeader(
    "CDN-Cache-Control",
    `max-age=${STARS_CACHE_SECONDS}, stale-while-revalidate=${STALE_SECONDS}`
  )
  return readRepoStars()
})
