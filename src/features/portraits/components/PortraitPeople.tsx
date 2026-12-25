import { useId, useRef, useState } from "react"

import { cn } from "cn"

import { useOnScreen } from "@/hooks/use-on-screen"

import { PortraitPerson } from "@/features/portraits/components/PortraitPerson"
import { PEOPLE_ID } from "@/features/portraits/constants/themes.constants"
import { themesFor } from "@/features/portraits/helpers/themes-for"
import { useWardrobe } from "@/features/portraits/hooks/use-wardrobe"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

/**
 * Of the six columns, one for each person, so the faces are as large everywhere. Somebody alone stands
 * at the end of the row, away from the theme before. On a phone and a tablet the names of four need the room of that
 * gap, so all five of the row stand equally far apart.
 */
const SPANS: Record<number, string> = {
  1: "col-span-1 col-start-6",
  3: "col-span-3",
  4: "col-span-5 max-lg:pr-[5%] lg:col-span-4",
  5: "col-span-5"
}

type PortraitPeopleProps = {
  code: string | undefined
  onPick: (id: string) => void
}

export function PortraitPeople({ code, onPick }: PortraitPeopleProps) {
  const titleId = useId()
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
        {themesFor(getLocale()).map(({ id, title, people }) => (
          <div
            key={id}
            className={cn(
              "row-span-2 grid grid-cols-1 grid-rows-subgrid gap-y-2",
              SPANS[people.length] ?? "col-span-6"
            )}
          >
            {/* On the faces of its row, also when the title next to it is longer. */}
            <h3
              id={`${titleId}-${id}`}
              className={cn(
                "self-end justify-self-center text-center text-sm text-muted-foreground max-[359px]:text-xs md:px-1",
                // The title of one person is wider than the face on a tablet, and there it stays centered.
                people.length === 1
                  ? "lg:justify-self-start lg:text-start"
                  : "md:justify-self-start md:text-start"
              )}
            >
              {title()}
            </h3>
            {/* The widths are shares of the row, so a narrow column shrinks the faces. */}
            <div
              role="radiogroup"
              aria-labelledby={`${titleId}-${id}`}
              className={cn(
                "flex w-full max-md:justify-center",
                people.length === 4 && "max-lg:gap-[5.26%]"
              )}
            >
              {people.map((person) => (
                <div key={person.id} className="min-w-0 flex-1 max-md:px-0.5">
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
