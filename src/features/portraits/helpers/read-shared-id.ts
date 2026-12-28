import { isReadyMade } from "@/features/portraits/helpers/is-ready-made"
import { decodePortrait } from "@/features/portraits/helpers/portrait-code"

/** The ID in what somebody was sent: only the ID, a link, or a whole message with either of them. */
export function readSharedId(text: string) {
  const shared = text.trim().toLowerCase()
  const id =
    /[?&]p=([0-9a-z-]+)/.exec(shared)?.[1] ?? /\ba[0-9a-z]{19,}\b/.exec(shared)?.[0] ?? shared

  if (isReadyMade(id)) return id
  return id && decodePortrait(id) ? id : null
}
