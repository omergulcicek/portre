import { useState } from "react"

import { createFileRoute, redirect } from "@tanstack/react-router"
import * as z from "zod/mini"

import { shareImageMeta } from "@/config/seo.config"
import { siteConfig } from "@/config/site.config"

import { trackCreate, trackEvent } from "@/lib/analytics"
import { hreflangLinks, localizedUrl } from "@/helpers/localized-url"

import { Pending } from "@/components/shared/Pending"
import { PortraitFromPhoto } from "@/features/portraits/components/PortraitFromPhoto"
import { PortraitPeople } from "@/features/portraits/components/PortraitPeople"
import { PortraitPlaces } from "@/features/portraits/components/PortraitPlaces"
import { PortraitRandom } from "@/features/portraits/components/PortraitRandom"
import { PortraitSnippet } from "@/features/portraits/components/PortraitSnippet"
import { PortraitStudio } from "@/features/portraits/components/PortraitStudio"
import { isReadyMade } from "@/features/portraits/helpers/is-ready-made"
import { needsWardrobe } from "@/features/portraits/helpers/needs-wardrobe"
import { codeOfLook } from "@/features/portraits/helpers/portrait-look"
import { shareImagePath } from "@/features/portraits/helpers/share-image-path"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

export const Route = createFileRoute("/{-$lang}/")({
  // The whole portrait lives in `p`, so the address bar is already the share link.
  // The router reads `?p=123` as a number. It is a broken code like any other.
  // `look` is the same in words, for an AI that writes a link: it moves to the one with the code.
  validateSearch: z.object({
    look: z.catch(z.optional(z.string()), undefined),
    p: z.catch(z.optional(z.union([z.string(), z.number(), z.boolean()])), undefined)
  }),
  // The drawing of a name is on the page from the start. While that page comes alive, client.tsx waits for it.
  beforeLoad: async ({ search, params }) => {
    if (search.look !== undefined) {
      const p = codeOfLook(search.look) ?? search.p
      throw redirect({ to: "/{-$lang}", params, search: { p }, replace: true })
    }
    if (needsWardrobe(search.p?.toString())) await loadWardrobe()
  },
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
  const countCopy = () => setCopies((count) => count + 1)

  return (
    <>
      <PortraitStudio
        code={portraitCode}
        copies={copies}
        onCopy={() => {
          countCopy()
          trackEvent("id_copy")
        }}
        onShare={() => trackEvent("portrait_share")}
        onCodeChange={(code) => {
          trackCreate()
          void navigate({ search: { p: code }, replace: true, resetScroll: false })
        }}
      >
        <PortraitPeople
          code={portraitCode}
          // One new history entry, however many people are tried: the back button returns to the
          // visitor's own portrait.
          onPick={(code) =>
            void navigate({
              search: { p: code },
              replace: isReadyMade(portraitCode),
              resetScroll: false
            })
          }
        />
      </PortraitStudio>
      <PortraitFromPhoto />
      {siteConfig.showSnippet && (
        <PortraitSnippet
          code={portraitCode}
          copies={copies}
          onCopy={() => {
            countCopy()
            trackEvent("snippet_copy")
          }}
        />
      )}
      {siteConfig.showSnippet && <PortraitRandom />}
      <PortraitPlaces code={portraitCode} />
    </>
  )
}
