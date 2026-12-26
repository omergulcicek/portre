import { startTransition, StrictMode } from "react"

import { StartClient } from "@tanstack/react-start/client"
import { hydrateRoot } from "react-dom/client"

import { startAnalytics } from "@/lib/analytics"

import { needsWardrobe } from "@/features/portraits/helpers/needs-wardrobe"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"

/**
 * A page of a ready-made portrait waits for its drawing first. If it came alive without it, React would
 * empty the page for a moment, and everything below would jump.
 */
async function start() {
  const code = new URLSearchParams(window.location.search).get("p") ?? undefined
  if (needsWardrobe(code)) await loadWardrobe()

  startAnalytics()
  startTransition(() => {
    hydrateRoot(
      document,
      <StrictMode>
        <StartClient />
      </StrictMode>
    )
  })
}

void start()
