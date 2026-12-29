import { createFileRoute } from "@tanstack/react-router"

import { appLinks } from "@/helpers/app-links"

export const Route = createFileRoute("/.well-known/apple-app-site-association")({
  server: { handlers: { GET: async () => Response.json(appLinks) } }
})
