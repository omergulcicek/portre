import { useDeferredValue, useId } from "react"

import { GITSCOUT_URLS } from "@/constants/gitscout.constants"

import { ArastaSurprise } from "@/features/portraits/components/ArastaSurprise"
import { CommentsExample } from "@/features/portraits/components/CommentsExample"
import { GitscoutCardExample } from "@/features/portraits/components/GitscoutCardExample"
import { PlaceLabel } from "@/features/portraits/components/PlaceLabel"
import { SiteHeaderExample } from "@/features/portraits/components/SiteHeaderExample"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

type PortraitPlacesProps = {
  code: string | undefined
}

/** Where a portrait can go, with the one of the visitor on the site and on the card. */
export function PortraitPlaces({ code }: PortraitPlacesProps) {
  const titleId = useId()
  // The studio above answers a choice first, and these follow when there is time.
  const portrait = decodePortrait(useDeferredValue(code)) ?? DEFAULT_PORTRAIT

  return (
    <section aria-labelledby={titleId} className="mx-auto w-full max-w-5xl px-4 sm:px-6">
      <div className="border-t pt-8 pb-12">
        <h2 id={titleId} className="font-semibold tracking-tight">
          {m.places_title()}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{m.places_description()}</p>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-7 lg:grid-cols-[minmax(0,1fr)_16rem_16rem]">
          <div className="col-span-2 flex min-w-0 flex-col gap-5 sm:max-lg:flex-row sm:max-lg:gap-7 lg:col-span-1">
            <div className="flex flex-1 flex-col">
              <PlaceLabel>{m.places_site()}</PlaceLabel>
              <SiteHeaderExample portrait={portrait} />
            </div>
            <div className="sm:max-lg:flex-1">
              <PlaceLabel>{m.places_comments()}</PlaceLabel>
              <CommentsExample />
            </div>
          </div>
          <div className="flex min-w-0 flex-col">
            <PlaceLabel soon note={m.places_card_note()}>
              {m.places_card_before()}
              <a
                href={GITSCOUT_URLS[getLocale()]}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring"
              >
                Gitscout
                <span className="sr-only"> {m.new_tab()}</span>
              </a>
              {m.places_card_after()}
            </PlaceLabel>
            <GitscoutCardExample portrait={portrait} />
          </div>
          <div className="flex min-w-0 flex-col">
            <PlaceLabel soon note={m.places_arasta_note()}>
              {m.places_arasta()}
            </PlaceLabel>
            <ArastaSurprise />
          </div>
        </div>
      </div>
    </section>
  )
}
