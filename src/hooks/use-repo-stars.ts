import { useEffect, useState } from "react"

import { getRepoStars } from "@/server/repo-stars.functions"

/** The stars of the repo, or null until the count is here and while there is none. */
export function useRepoStars() {
  const [stars, setStars] = useState<number | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    getRepoStars({ signal: controller.signal }).then(
      (count) => {
        if (!controller.signal.aborted) setStars(count)
      },
      // The link works without a count.
      () => undefined
    )
    return () => controller.abort()
  }, [])

  return stars
}
