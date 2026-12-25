import { useId, useRef, useState } from "react"

import { cn } from "cn"

import { useOnScreen } from "@/hooks/use-on-screen"

import { PortraitPerson } from "@/features/portraits/components/PortraitPerson"
import { PEOPLE_ID, THEMES } from "@/features/portraits/constants/themes.constants"
import { useWardrobe } from "@/features/portraits/hooks/use-wardrobe"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

type PortraitPeopleProps = {
  code: string | undefined
  onPick: (id: string) => void
}

export function PortraitPeople({ code, onPick }: PortraitPeopleProps) {
  const titleId = useId()
  const locale = getLocale()
  const [hovered, setHovered] = useState<string | null>(null)
  // Only the face touched last is alive, so it can glide back to calm and the others stay still.
  const [lively, setLively] = useState<string | null>(null)

  const section = useRef<HTMLElement>(null)
  // The drawings are a file of their own, for those who come down here.
  const drawn = useWardrobe(useOnScreen(section, "100px"))

  return (
    <section
      ref={section}
      id={PEOPLE_ID}
      aria-labelledby={titleId}
      className="-mx-1 flex scroll-mt-[calc(var(--mini)+2rem)] flex-col items-center gap-5 md:scroll-mt-10 md:items-start"
    >
      <h2 id={titleId} tabIndex={-1} className="font-semibold tracking-tight outline-none md:px-1">
        {m.people_title()}
      </h2>
      <div className="grid w-full max-w-108 grid-cols-6 gap-y-7 md:max-w-none">
        {THEMES.filter(({ only }) => !only || only === locale).map(({ id, title, people }) => (
          <div
            key={id}
            className={cn(
              "flex flex-col items-center gap-2 md:items-start",
              people.length <= 3 ? "col-span-3" : "col-span-6"
            )}
          >
            <h3
              id={`${titleId}-${id}`}
              className="text-center text-sm text-muted-foreground max-[359px]:text-xs md:px-1 md:text-start"
            >
              {title()}
            </h3>
            {/* The widths are shares of the row, so a narrow column shrinks the faces. */}
            <div
              role="radiogroup"
              aria-labelledby={`${titleId}-${id}`}
              className="flex w-full max-md:justify-center"
            >
              {people.map((person) => (
                <div
                  key={person.id}
                  className={cn("min-w-0 max-md:px-0.5", people.length < 3 ? "w-1/3" : "flex-1")}
                >
                  <PortraitPerson
                    person={person}
                    drawn={drawn}
                    group={titleId}
                    checked={code === person.id}
                    hovered={hovered === person.id}
                    lively={lively === person.id}
                    onEnter={() => {
                      setHovered(person.id)
                      setLively(person.id)
                    }}
                    onLeave={() => setHovered(null)}
                    onPick={() => onPick(person.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
