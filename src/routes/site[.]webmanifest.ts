import { createFileRoute } from "@tanstack/react-router"

import { siteConfig } from "@/config/site.config"

export const Route = createFileRoute("/site.webmanifest")({
  server: {
    handlers: {
      GET: async () => {
        const manifest = {
          name: siteConfig.name,
          short_name: siteConfig.shortName,
          description: siteConfig.description,
          start_url: "/",
          display: "standalone",
          background_color: "#ffffff",
          theme_color: "#a5e3de",
          icons: [
            {
              src: "/logo.webp?v=10",
              sizes: "96x96",
              type: "image/webp"
            },
            {
              src: "/icon-192.png?v=10",
              sizes: "192x192",
              type: "image/png"
            },
            {
              src: "/icon-512.png?v=10",
              sizes: "512x512",
              type: "image/png"
            }
          ]
        }

        return Response.json(manifest, {
          headers: { "Content-Type": "application/manifest+json; charset=utf-8" }
        })
      }
    }
  }
})
