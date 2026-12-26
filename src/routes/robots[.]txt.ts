import { createFileRoute } from "@tanstack/react-router"

import { siteConfig } from "@/config/site.config"

import { robotsTxt } from "@/helpers/robots-txt"

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async () => {
        return new Response(robotsTxt(siteConfig.url), {
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        })
      }
    }
  }
})
