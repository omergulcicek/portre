import { useId, useState } from "react"
import type { CSSProperties } from "react"

import { Portrait } from "@/features/portraits/components/Portrait"
import { PEOPLE } from "@/features/portraits/constants/people.constants"
import { perRow } from "@/features/portraits/helpers/per-row"
import { decodePortrait, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import * as m from "@/paraglide/messages.js"

type PortraitPeopleProps = {
  code: string | undefined
  onPick: (code: string) => void
}

const ROWS = {
  "--narrow": perRow(PEOPLE.length, 5),
  "--wide": perRow(PEOPLE.length, 6)
} as CSSProperties

export function PortraitPeople({ code, onPick }: PortraitPeopleProps) {
  const titleId = useId()
  const [hovered, setHovered] = useState<string | null>(null)
  // Only the face touched last is alive, so it can glide back to calm and the others stay still.
  const [lively, setLively] = useState<string | null>(null)

  const shown = encodePortrait(decodePortrait(code))

  return (
    <section aria-labelledby={titleId} className="flex w-full flex-col items-center gap-2">
      <h2 id={titleId} className="text-sm text-muted-foreground max-md:sr-only">
        {m.people_title()}
      </h2>
      {/* The widths are shares of the row, so a narrow column shrinks the faces and keeps the rows. */}
      <ul
        style={ROWS}
        className="flex w-full max-w-[calc(var(--per-row)*4.5rem)] flex-wrap justify-center gap-y-3 [--per-row:var(--narrow)] md:max-w-[calc(var(--per-row)*3.75rem)] md:gap-y-2 md:[--per-row:var(--wide)]"
      >
        {PEOPLE.map((person) => (
          <li key={person.code} className="w-[calc(100%/var(--per-row))] max-md:px-1">
            <button
              type="button"
              aria-pressed={shown === person.code}
              onClick={() => onPick(person.code)}
              onPointerEnter={() => {
                setHovered(person.code)
                setLively(person.code)
              }}
              onPointerLeave={() => setHovered(null)}
              className="group flex w-full touch-manipulation flex-col items-center gap-1 rounded-2xl text-xs text-muted-foreground transition-colors outline-none hover:text-foreground aria-pressed:font-semibold aria-pressed:text-foreground"
            >
              <span className="block w-full rounded-portrait-1 p-1 transition-shadow group-focus-visible:ring-4 group-focus-visible:ring-ring group-aria-pressed:ring-2 group-aria-pressed:ring-foreground">
                <Portrait
                  portrait={decodePortrait(person.code)}
                  mood={hovered === person.code ? "smile" : "calm"}
                  animated={lively === person.code}
                  className="w-full"
                />
              </span>
              <span translate="no" className="w-full wrap-break-word">
                {person.name}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
