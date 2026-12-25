import { PlacePortrait } from "@/features/portraits/components/PlacePortrait"
import { personPortrait } from "@/features/portraits/helpers/person-portrait"
import * as m from "@/paraglide/messages.js"

/** Three of the ready-made people. Asya is the one who sulks in the footer. */
const COMMENTS = [
  {
    name: "Merve",
    portrait: personPortrait("Merve"),
    text: m.places_comment_first,
    time: m.places_comment_first_time
  },
  {
    name: "Ömer",
    portrait: personPortrait("Ömer"),
    text: m.places_comment_second,
    time: m.places_comment_second_time
  },
  {
    name: "Asya",
    portrait: personPortrait("Asya"),
    text: m.places_comment_last,
    time: m.places_comment_last_time
  }
] as const

export function CommentsExample() {
  return (
    <div aria-hidden className="divide-y overflow-hidden rounded-2xl border text-sm">
      {COMMENTS.map(({ name, text, time, portrait }) => (
        <div key={name} className="flex gap-3 px-4 py-2">
          <PlacePortrait portrait={portrait} className="size-10" />
          <div className="min-w-0">
            <span className="font-semibold">{name}</span>{" "}
            <span className="text-xs text-muted-foreground">{time()}</span>
            <p className="text-pretty">{text()}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
