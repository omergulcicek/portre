import type { SiteConfig } from "@/types/site-config.types"
import { env } from "@/env"

// FIXME: public/og.png is still the image of ViraStack.
export const siteConfig: SiteConfig = {
  name: env.VITE_APP_NAME,
  description: "Make a face that blinks, looks around and follows your cursor. No account needed.",
  shortName: "Portre",
  url: env.VITE_APP_URL,
  ogImage: `${env.VITE_APP_URL}/og.png`,
  links: {
    github: "https://github.com/omergulcicek/portre"
  }
}
