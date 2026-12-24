import { createFileRoute } from "@tanstack/react-router"
import { renderToStaticMarkup } from "react-dom/server"

import { siteConfig } from "@/config/site.config"

import { publicDomain } from "@/helpers/public-domain"

import { PortraitShareImage } from "@/features/portraits/components/PortraitShareImage"
import { decodePortrait } from "@/features/portraits/helpers/portrait-code"
import { svgToPng } from "@/server/svg-to-png.server"

export const Route = createFileRoute("/og/{$code}.png")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        // Without a code there is the image of the site, see seo.config.ts.
        const portrait = params.code ? decodePortrait(params.code) : null
        if (!portrait) return new Response("Nobody has this code", { status: 404 })

        const svg = renderToStaticMarkup(
          <PortraitShareImage portrait={portrait} domain={publicDomain(siteConfig.url)} />
        )
        const png = await svgToPng(svg)

        return new Response(new Uint8Array(png), {
          headers: {
            "Content-Type": "image/png",
            // One code is always the same image, and a new drawing gets a new address.
            "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable"
          }
        })
      }
    }
  }
})
