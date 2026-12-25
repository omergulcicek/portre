import type { SiteConfig } from "@/types/site-config.types"
import { env } from "@/env"

export const siteConfig: SiteConfig = {
  name: env.VITE_APP_NAME,
  description: "Make a face that blinks, looks around and follows your cursor. No account needed.",
  shortName: "Portre",
  url: env.VITE_APP_URL,
  links: {
    github: "https://github.com/omergulcicek/portre",
    buyMeACoffee: "https://buymeacoffee.com/omergulcicek"
  },
  // The repo is still private. Turn this on when it opens, and the links and the star count appear.
  repoPublic: false,
  showSnippet: true,
  // The npm package is not published yet. Turn this on when it is, and the "coming soon" label goes.
  npmPublished: false
}
