import { useState } from "react"

import { createFileRoute } from "@tanstack/react-router"
import * as z from "zod/mini"

import { hreflangLinks } from "@/helpers/localized-url"

import { Pending } from "@/components/shared/Pending"
import { PortraitPeople } from "@/features/portraits/components/PortraitPeople"
import { PortraitSnippet } from "@/features/portraits/components/PortraitSnippet"
import { PortraitStudio } from "@/features/portraits/components/PortraitStudio"

export const Route = createFileRoute("/{-$lang}/")({
  // The whole portrait lives in `p`, so the address bar is already the share link.
  validateSearch: z.object({ p: z.catch(z.optional(z.string()), undefined) }),
  head: () => ({ links: hreflangLinks("/") }),
  pendingComponent: Pending,
  component: Home
})

function Home() {
  const { p } = Route.useSearch()
  const navigate = Route.useNavigate()
  const [copies, setCopies] = useState(0)

  return (
    <>
      <PortraitStudio
        code={p}
        copies={copies}
        onCodeChange={(code) =>
          void navigate({ search: { p: code }, replace: true, resetScroll: false })
        }
      >
        <PortraitPeople
          code={p}
          // A new history entry: the back button returns to the visitor's own portrait.
          onPick={(code) => void navigate({ search: { p: code }, resetScroll: false })}
        />
      </PortraitStudio>
      <PortraitSnippet code={p} onCopy={() => setCopies((count) => count + 1)} />
    </>
  )
}
