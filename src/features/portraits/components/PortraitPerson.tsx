import { Portrait } from "@/features/portraits/components/Portrait"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import type { Person } from "@/features/portraits/types/person.types"

type PortraitPersonProps = {
  person: Person
  /** Without its drawing there is a box of the same size. */
  drawn: boolean
  /** The name that the radios of all rows have in common, so only one of them is chosen. */
  group: string
  checked: boolean
  hovered: boolean
  lively: boolean
  onEnter: () => void
  onLeave: () => void
  onPick: () => void
}

/** One face to choose, with its name below. */
export function PortraitPerson({
  person,
  drawn,
  group,
  checked,
  hovered,
  lively,
  onEnter,
  onLeave,
  onPick
}: PortraitPersonProps) {
  const name = typeof person.name === "string" ? person.name : person.name()

  return (
    <label
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      className="group relative flex w-full cursor-pointer touch-manipulation flex-col items-center gap-1 rounded-2xl text-center text-xs text-muted-foreground transition-colors hover:text-foreground has-checked:text-foreground max-[359px]:text-[0.625rem] md:max-[53rem]:text-[0.625rem]"
    >
      <input
        type="radio"
        name={group}
        checked={checked}
        onChange={(event) => {
          // Safari does not focus what is clicked, and the arrow keys go on from the focus.
          event.currentTarget.focus({ preventScroll: true })
          onPick()
        }}
        aria-label={name}
        // Invisible but as large as the face, so keyboard focus scrolls all of it into view.
        className="absolute inset-0 size-full cursor-pointer opacity-0"
      />
      <span className="block w-full rounded-portrait-1 p-1 transition-shadow group-has-checked:ring-2 group-has-checked:ring-foreground group-has-focus-visible:ring-4 group-has-focus-visible:ring-ring">
        {drawn ? (
          <Portrait
            portrait={decodePortrait(person.id) ?? DEFAULT_PORTRAIT}
            mood={hovered ? "smile" : "calm"}
            animated={lively}
            className="w-full"
          />
        ) : (
          <span className="block aspect-square w-full rounded-portrait-1 bg-muted" />
        )}
      </span>
      {/* A word that is wider than the face stands out on both sides and does not break. A bold name is
          wider and could need one more line, so the chosen one gets a stroke, which takes no room. */}
      <span
        translate={typeof person.name === "string" ? "no" : undefined}
        className="flex w-full justify-center px-0.5 group-has-checked:[-webkit-text-stroke:0.035em]"
      >
        <span>{name}</span>
      </span>
    </label>
  )
}
