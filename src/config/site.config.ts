import type { SiteConfig } from "@/types/site-config.types"
import { env } from "@/env"

export const siteConfig: SiteConfig = {
  name: env.VITE_APP_NAME,
  description:
    "Make a face that blinks, looks around and follows your cursor. Free, no account needed. Start from a ready-made portrait, then download or share it.",
  shortName: "Portre",
  url: env.VITE_APP_URL,
  links: {
    github: "https://github.com/omergulcicek/portre",
    buyMeACoffee: "https://buymeacoffee.com/omergulcicek"
  },
  // Off, it hides the links to the repo and the star count, which only work while the repo is public.
  repoPublic: true,
  showSnippet: true,
  // The npm package is not published yet. Turn this on when it is, and the "coming soon" label goes.
  npmPublished: false
}
