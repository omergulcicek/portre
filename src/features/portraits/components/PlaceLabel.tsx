import type { ReactNode } from "react"

import { cn } from "cn"

import * as m from "@/paraglide/messages.js"

type PlaceLabelProps = {
  children: ReactNode
  /** The place does not take portraits yet. */
  soon?: boolean
  /** What the place is, for who does not know its name. */
  note?: string
}

/**
 * On a phone two columns stand side by side, so a label with a badge is smaller to stay in
 * one line. On the narrowest ones the badge has a line of its own, in both columns.
 */
export function PlaceLabel({ children, soon = false, note }: PlaceLabelProps) {
  return (
    <div className="mb-2.5 text-sm text-muted-foreground">
      <div
        className={cn(
          "flex flex-wrap items-center gap-x-1.5 gap-y-1 sm:gap-x-2",
          soon &&
            "max-[374px]:gap-x-1 max-[374px]:text-[0.6875rem] max-[339px]:flex-col max-[339px]:items-start max-sm:text-xs"
        )}
      >
        <p className={cn(note && "font-medium text-foreground")}>{children}</p>
        {soon && (
          <span className="shrink-0 rounded-full border px-1.5 py-0.5 text-[0.6875rem] leading-4 max-[374px]:px-1 max-[374px]:text-[0.625rem] sm:px-2 sm:text-xs">
            {m.places_soon()}
          </span>
        )}
      </div>
      {note && <p className="mt-0.5 text-xs max-[374px]:text-[0.625rem]">{note}</p>}
    </div>
  )
}
