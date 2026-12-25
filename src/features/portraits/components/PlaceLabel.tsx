import type { ReactNode } from "react"

import * as m from "@/paraglide/messages.js"

type PlaceLabelProps = {
  children: ReactNode
  /** The place does not take portraits yet. */
  soon?: boolean
}

/** On a phone the badge has a line of its own, in every column, so the examples start together. */
export function PlaceLabel({ children, soon = false }: PlaceLabelProps) {
  return (
    <div className="mb-2.5 flex flex-col items-start gap-x-2 gap-y-1.5 text-sm text-muted-foreground sm:flex-row sm:items-center">
      <p>{children}</p>
      {soon && (
        <span className="shrink-0 rounded-full border px-2 py-0.5 text-xs">{m.places_soon()}</span>
      )}
    </div>
  )
}
