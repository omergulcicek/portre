import { useId, useState } from "react"
import type { CSSProperties } from "react"

import { Portrait } from "@/features/portraits/components/Portrait"
import { PEOPLE } from "@/features/portraits/constants/people.constants"
import { perRow } from "@/features/portraits/helpers/per-row"
import {
  decodePortrait,
  DEFAULT_PORTRAIT,
  encodePortrait
} from "@/features/portraits/helpers/portrait-code"
import * as m from "@/paraglide/messages.js"

type PortraitPeopleProps = {
  code: string | undefined
  onPick: (code: string) => void
}

const ROWS = {
  "--narrow": perRow(PEOPLE.length, 5),
  "--wide": perRow(PEOPLE.length, 11)
} as CSSProperties

export function PortraitPeople({ code, onPick }: PortraitPeopleProps) {
  const titleId = useId()
  const [hovered, setHovered] = useState<string | null>(null)
  // Only the face touched last is alive, so it can glide back to calm and the others stay still.
  const [lively, setLively] = useState<string | null>(null)

  const portrait = decodePortrait(code)
  const shown = portrait && encodePortrait(portrait)

  return (
    <section
      aria-labelledby={titleId}
      className="flex w-full flex-col items-center gap-2 md:items-start md:gap-3"
    >
      <h2 id={titleId} className="text-sm text-muted-foreground md:font-medium md:text-foreground">
        {m.people_title()}
      </h2>
      {/* The widths are shares of the row, so a narrow column shrinks the faces and keeps the rows. */}
      <div
        role="radiogroup"
        aria-labelledby={titleId}
        style={ROWS}
        className="flex w-full max-w-[calc(var(--per-row)*4.5rem)] flex-wrap justify-center gap-y-3 [--per-row:var(--narrow)] md:-mx-1 md:w-[calc(100%+0.5rem)] md:max-w-none md:gap-y-3 md:[--per-row:var(--wide)]"
      >
        {PEOPLE.map((person) => (
          <div key={person.code} className="w-[calc(100%/var(--per-row))] max-md:px-1">
            <label
              onPointerEnter={() => {
                setHovered(person.code)
                setLively(person.code)
              }}
              onPointerLeave={() => setHovered(null)}
              className="group relative flex w-full cursor-pointer touch-manipulation flex-col items-center gap-1 rounded-2xl text-center text-xs text-muted-foreground transition-colors hover:text-foreground has-checked:font-semibold has-checked:text-foreground"
            >
              <input
                type="radio"
                name={titleId}
                checked={shown === person.code}
                onChange={(event) => {
                  // Safari does not focus what is clicked, and the arrow keys go on from the focus.
                  event.currentTarget.focus({ preventScroll: true })
                  onPick(person.code)
                }}
                aria-label={person.name}
                // Invisible but as large as the face, so keyboard focus scrolls all of it into view.
                className="absolute inset-0 size-full cursor-pointer opacity-0"
              />
              <span className="block w-full rounded-portrait-1 p-1 transition-shadow group-has-checked:ring-2 group-has-checked:ring-foreground group-has-focus-visible:ring-4 group-has-focus-visible:ring-ring">
                <Portrait
                  portrait={decodePortrait(person.code) ?? DEFAULT_PORTRAIT}
                  mood={hovered === person.code ? "smile" : "calm"}
                  animated={lively === person.code}
                  className="w-full"
                />
              </span>
              <span translate="no" className="w-full wrap-break-word">
                {person.name}
              </span>
            </label>
          </div>
        ))}
      </div>
    </section>
  )
}
