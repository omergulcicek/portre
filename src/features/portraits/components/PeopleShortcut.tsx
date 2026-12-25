import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Portrait } from "@/features/portraits/components/Portrait"
import { PEOPLE_ID, SHORTCUT_FACES } from "@/features/portraits/constants/themes.constants"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"
import * as m from "@/paraglide/messages.js"

/** Leads to the ready-made portraits, which are below the options and easy to miss. */
export function PeopleShortcut() {
  return (
    <Button
      variant="outline"
      size="sm"
      onPointerEnter={() => void loadWardrobe()}
      onFocus={() => void loadWardrobe()}
      onClick={() => {
        const section = document.getElementById(PEOPLE_ID)
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches
        section?.scrollIntoView({ behavior: still ? "instant" : "smooth" })
        section?.querySelector("h2")?.focus({ preventScroll: true })
      }}
      className="-my-2 rounded-full max-md:scroll-mt-[calc(var(--mini)+2rem)] min-[360px]:pl-1.5"
    >
      <span aria-hidden className="flex -space-x-1.5 max-[359px]:hidden">
        {Object.values(SHORTCUT_FACES).map((id) => (
          <span key={id} className="w-6 rounded-md">
            <Portrait portrait={decodePortrait(id) ?? DEFAULT_PORTRAIT} className="w-full" />
          </span>
        ))}
      </span>
      {m.people_shortcut()}
      <ChevronDownIcon aria-hidden />
    </Button>
  )
}
