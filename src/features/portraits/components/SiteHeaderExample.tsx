import { PlacePortrait } from "@/features/portraits/components/PlacePortrait"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import * as m from "@/paraglide/messages.js"

type SiteHeaderExampleProps = {
  portrait: Portrait
}

/** As wide as the lines of a page: a title, then a paragraph. */
const LINES = ["mb-1 h-4 w-2/5", "h-2.5 w-11/12", "h-2.5 w-4/5", "h-2.5 w-3/5"]

/** The top of a website. Nothing in it is a link, however much it looks like one. */
export function SiteHeaderExample({ portrait }: SiteHeaderExampleProps) {
  return (
    <div aria-hidden className="flex flex-1 flex-col overflow-hidden rounded-2xl border">
      <div className="flex items-center gap-3 border-b px-4 py-3 text-sm">
        <PlacePortrait portrait={portrait} className="size-10" />
        <span className="text-base font-semibold">{m.places_site_name()}</span>
        <span className="ml-auto text-muted-foreground">{m.places_site_posts()}</span>
        <span className="text-muted-foreground">{m.places_site_projects()}</span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-2.5 px-4 py-5">
        {LINES.map((line) => (
          <div key={line} className={`rounded-full bg-foreground/8 ${line}`} />
        ))}
      </div>
    </div>
  )
}
