import { ChevronDownIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Portrait } from "@/features/portraits/components/Portrait"
import { PEOPLE_ID, SHORTCUT_FACES } from "@/features/portraits/constants/themes.constants"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { scrollToSection } from "@/features/portraits/helpers/scroll-to-section"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"
import { useIsAbove } from "@/features/portraits/hooks/use-is-above"
import * as m from "@/paraglide/messages.js"

type PeopleShortcutProps = {
  onOpen: () => void
  /** On a phone it leaves room for one more button. */
  narrow?: boolean
}

/** Leads to the ready-made portraits, which are below the options and easy to miss. */
export function PeopleShortcut({ onOpen, narrow }: PeopleShortcutProps) {
  const isAbove = useIsAbove(PEOPLE_ID)

  return (
    <Button
      variant="outline"
      size="sm"
      onPointerEnter={() => void loadWardrobe()}
      onFocus={() => void loadWardrobe()}
      onClick={() => {
        onOpen()
        scrollToSection(PEOPLE_ID)
      }}
      className={cn(
        "-my-2 rounded-full max-md:scroll-mt-[calc(var(--mini)+2rem)]",
        narrow ? "min-[430px]:pl-1.5" : "min-[360px]:pl-1.5"
      )}
    >
      <span
        aria-hidden
        className={cn("flex -space-x-1.5 max-[359px]:hidden", narrow && "max-[429px]:hidden")}
      >
        {Object.values(SHORTCUT_FACES).map((id) => (
          <span key={id} className="w-6 rounded-md">
            <Portrait portrait={decodePortrait(id) ?? DEFAULT_PORTRAIT} className="w-full" />
          </span>
        ))}
      </span>
      {m.people_shortcut()}
      <ChevronDownIcon
        aria-hidden
        className={cn(
          "transition-transform motion-reduce:transition-none",
          isAbove && "rotate-180"
        )}
      />
    </Button>
  )
}
