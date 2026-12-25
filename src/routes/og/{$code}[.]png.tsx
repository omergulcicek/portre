import { createFileRoute } from "@tanstack/react-router"
import { renderToStaticMarkup } from "react-dom/server"

import { siteConfig } from "@/config/site.config"

import { publicDomain } from "@/helpers/public-domain"

import { PortraitShareImage } from "@/features/portraits/components/PortraitShareImage"
import { isReadyMade } from "@/features/portraits/helpers/is-ready-made"
import { needsWardrobe } from "@/features/portraits/helpers/needs-wardrobe"
import { decodePortrait } from "@/features/portraits/helpers/portrait-code"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"
import { svgToPng } from "@/server/svg-to-png.server"

export const Route = createFileRoute("/og/{$code}.png")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        // Without a code there is the image of the site, see seo.config.ts.
        if (needsWardrobe(params.code)) await loadWardrobe()
        const portrait = params.code ? decodePortrait(params.code) : null
        if (!portrait) return new Response("Nobody has this code", { status: 404 })

        const svg = renderToStaticMarkup(
          <PortraitShareImage portrait={portrait} domain={publicDomain(siteConfig.url)} />
        )
        const png = await svgToPng(svg)

        return new Response(new Uint8Array(png), {
          headers: {
            "Content-Type": "image/png",
            // One code is always the same image, and a new drawing gets a new address. What a name
            // stands for can change.
            "Cache-Control": isReadyMade(params.code)
              ? "public, max-age=3600"
              : "public, max-age=31536000, s-maxage=31536000, immutable"
          }
        })
      }
    }
  }
})
