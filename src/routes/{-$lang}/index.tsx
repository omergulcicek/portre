import { useState } from "react"

import { createFileRoute } from "@tanstack/react-router"
import * as z from "zod/mini"

import { shareImageMeta } from "@/config/seo.config"
import { siteConfig } from "@/config/site.config"

import { hreflangLinks, localizedUrl } from "@/helpers/localized-url"

import { Pending } from "@/components/shared/Pending"
import { PortraitPeople } from "@/features/portraits/components/PortraitPeople"
import { PortraitPlaces } from "@/features/portraits/components/PortraitPlaces"
import { PortraitSnippet } from "@/features/portraits/components/PortraitSnippet"
import { PortraitStudio } from "@/features/portraits/components/PortraitStudio"
import { shareImagePath } from "@/features/portraits/helpers/share-image-path"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

export const Route = createFileRoute("/{-$lang}/")({
  // The whole portrait lives in `p`, so the address bar is already the share link.
  // The router reads `?p=123` as a number. It is a broken code like any other.
  validateSearch: z.object({
    p: z.catch(z.optional(z.union([z.string(), z.number(), z.boolean()])), undefined)
  }),
  head: ({ match }) => {
    // Without `p`: every portrait is the same page to a search engine.
    const url = localizedUrl("/", getLocale())
    const image = shareImagePath(match.search.p?.toString())
    return {
      meta: [
        { property: "og:url", content: url },
        ...(image ? shareImageMeta(image, m.portrait_image_alt()) : [])
      ],
      links: [{ rel: "canonical", href: url }, ...hreflangLinks("/")]
    }
  },
  pendingComponent: Pending,
  component: Home
})

function Home() {
  const { p } = Route.useSearch()
  const portraitCode = p?.toString()
  const navigate = Route.useNavigate()
  const [copies, setCopies] = useState(0)

  return (
    <>
      <PortraitStudio
        code={portraitCode}
        copies={copies}
        onCodeChange={(code) =>
          void navigate({ search: { p: code }, replace: true, resetScroll: false })
        }
      >
        <PortraitPeople
          code={portraitCode}
          // A new history entry: the back button returns to the visitor's own portrait.
          onPick={(code) => void navigate({ search: { p: code }, resetScroll: false })}
        />
      </PortraitStudio>
      <PortraitPlaces code={portraitCode} />
      {siteConfig.showReactSnippet && (
        <PortraitSnippet
          code={portraitCode}
          copies={copies}
          onCopy={() => setCopies((count) => count + 1)}
        />
      )}
    </>
  )
}
