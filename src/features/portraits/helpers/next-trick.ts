import { SIGNATURE_TRICKS } from "@/features/portraits/constants/signature-tricks.constants"
import {
  ALL_TRICKS,
  CALM_SIGNATURES,
  CALM_TRICKS,
  TRICK_FOR
} from "@/features/portraits/constants/trick-order.constants"
import { isHidden } from "@/features/portraits/helpers/is-hidden"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import type { TrickName } from "@/features/portraits/types/trick.types"

/** What was shown so far, and the outfit's own trick at that time. */
export type Shown = { opener?: TrickName; seen: readonly TrickName[] }

/** The one trick that belongs to this ready-made portrait. */
export function signatureTrick(portrait: Portrait, calm = false) {
  const { character } = portrait
  const trick = character && SIGNATURE_TRICKS[character]
  return trick && (!calm || CALM_SIGNATURES.includes(trick)) ? trick : undefined
}

/** The trick that suits what the character wears. */
export function openingTrick(portrait: Portrait, calm = false): TrickName {
  const tricks = calm ? CALM_TRICKS : ALL_TRICKS
  const suits = TRICK_FOR.find(
    ({ part, options, trick }) =>
      tricks.includes(trick) &&
      (options as readonly string[]).includes(portrait[part]) &&
      !isHidden(part, portrait)
  )
  return suits?.trick ?? tricks[0] ?? "balloon"
}

/**
 * The outfit's own trick first, then the others in any order, each of them once before one comes
 * back. An outfit with another trick of its own starts all over. Who has a signature only does that.
 */
export function nextTrick(
  { opener, seen }: Shown,
  portrait: Portrait,
  calm: boolean
): { name: TrickName; shown: Shown } {
  const signature = signatureTrick(portrait, calm)
  if (signature) return { name: signature, shown: { opener: signature, seen: [signature] } }

  const tricks = calm ? CALM_TRICKS : ALL_TRICKS
  const opening = openingTrick(portrait, calm)
  const last = seen.at(-1)
  const before = opener === opening ? seen.filter((name) => tricks.includes(name)) : []
  const left = tricks.filter((name) => !before.includes(name))
  // Never the same one twice in a row, also not at the start of a new round.
  const choice = (left.length > 0 ? left : tricks).filter((name) => name !== last)
  const name = choice.includes(opening)
    ? opening
    : (choice[Math.floor(Math.random() * choice.length)] ?? opening)
  return { name, shown: { opener: opening, seen: left.length > 0 ? [...before, name] : [name] } }
}
