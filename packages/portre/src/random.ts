import { seededId } from "@/features/portraits/helpers/seeded-id"
import type { PortreProps } from "@/features/portraits/types/portre.types"

/** The text of the attribute: empty is somebody else every time. Without it nothing is random. */
export const randomAttribute = (random: PortreProps["random"]) =>
  random === undefined || random === false ? undefined : random === true ? "" : String(random)

/**
 * The code to draw: the own one, or the one that belongs to the text of `random`. Undefined when it is
 * different every time, and only the browser picks that one, or a server would send somebody else.
 */
export function codeFor(id: string | undefined, random: string | undefined) {
  if (id || random === undefined || random === "false") return id ?? ""
  return random === "" || random === "true" ? undefined : seededId(random)
}
