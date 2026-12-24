import { useDeferredValue, useId } from "react"

import { GITSCOUT_URLS } from "@/constants/gitscout.constants"

import { CommentsExample } from "@/features/portraits/components/CommentsExample"
import { GitscoutCardExample } from "@/features/portraits/components/GitscoutCardExample"
import { SiteHeaderExample } from "@/features/portraits/components/SiteHeaderExample"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

type PortraitPlacesProps = {
  code: string | undefined
}

const labelClass = "mb-2 text-sm text-muted-foreground"

/** Where a portrait can go, with the one of the visitor in every place. */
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
        <div className="mt-6 grid gap-7 md:grid-cols-[minmax(0,1fr)_21.25rem] md:gap-8">
          <div className="flex min-w-0 flex-col gap-7">
            <div className="flex flex-1 flex-col">
              <p className={labelClass}>{m.places_site()}</p>
              <SiteHeaderExample portrait={portrait} />
            </div>
            <div>
              <p className={labelClass}>{m.places_comments()}</p>
              <CommentsExample portrait={portrait} />
            </div>
          </div>
          <div className="min-w-0">
            <p className={labelClass}>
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
              <span className="ml-2 rounded-full border px-2 py-0.5 text-xs">
                {m.places_card_soon()}
              </span>
            </p>
            <GitscoutCardExample portrait={portrait} />
          </div>
        </div>
      </div>
    </section>
  )
}
