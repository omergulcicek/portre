import { PlacePortrait } from "@/features/portraits/components/PlacePortrait"
import { PEOPLE } from "@/features/portraits/constants/people.constants"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import * as m from "@/paraglide/messages.js"

type CommentsExampleProps = {
  portrait: Portrait
}

const portraitOf = (name: (typeof PEOPLE)[number]["name"]) =>
  decodePortrait(PEOPLE.find((person) => person.name === name)?.code) ?? DEFAULT_PORTRAIT

const MERVE = portraitOf("Merve")
const FKA = portraitOf("FKA")

/** Two of the ready-made people, and the visitor between them. */
export function CommentsExample({ portrait }: CommentsExampleProps) {
  const comments = [
    {
      name: "Merve",
      portrait: MERVE,
      text: m.places_comment_first(),
      time: m.places_comment_first_time()
    },
    {
      name: m.places_you(),
      portrait,
      text: m.places_comment_yours(),
      time: m.places_comment_yours_time()
    },
    {
      name: "FKA",
      portrait: FKA,
      text: m.places_comment_last(),
      time: m.places_comment_last_time()
    }
  ]

  return (
    <div aria-hidden className="divide-y overflow-hidden rounded-2xl border text-sm">
      {comments.map((comment) => (
        <div key={comment.name} className="flex gap-3 px-4 py-3.5">
          <PlacePortrait portrait={comment.portrait} className="size-11" />
          <div className="min-w-0">
            <span className="font-semibold">{comment.name}</span>{" "}
            <span className="text-xs text-muted-foreground">{comment.time}</span>
            <p className="text-pretty">{comment.text}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
