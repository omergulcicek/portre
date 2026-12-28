import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"
import { portreSize } from "@/features/portraits/helpers/portre-size"
import type {
  PortreIdProps,
  PortreOptions,
  PortreProps
} from "@/features/portraits/types/portre.types"

import { codeFor, randomAttribute } from "./random"

export const TAG = "portre-avatar"

type Switch = Exclude<keyof PortreOptions, "size">

/** The attributes that are on or off. The portrait itself is in `code`, and its name in `label`. */
export const SWITCHES: Record<Switch, string> = {
  popOut: "pop-out",
  fullBody: "full-body",
  followPointer: "follow-pointer",
  blink: "blink",
  reactions: "reactions",
  animated: "animated"
}

const SWITCH_NAMES = Object.keys(SWITCHES) as Switch[]

export const ATTRIBUTES = ["code", "random", "size", "label", ...Object.values(SWITCHES)]

/**
 * An attribute that is not there leaves the default, and only "false" turns one off. `anybody` gives a
 * code for an avatar that is different every time.
 */
export function readAttributes(element: Element, anybody: () => string): PortreIdProps {
  const size = Number.parseFloat(element.getAttribute("size") ?? "")
  const switches = SWITCH_NAMES.map((name) => {
    const value = element.getAttribute(SWITCHES[name])
    return [name, value === null ? DEFAULT_OPTIONS[name] : value !== "false"]
  })
  return {
    id:
      codeFor(
        element.getAttribute("code") ?? undefined,
        element.getAttribute("random") ?? undefined
      ) ?? anybody(),
    title: element.getAttribute("label") ?? undefined,
    size: portreSize(size),
    ...Object.fromEntries(switches)
  }
}

/**
 * The attributes for some props, without the ones at their default. All of them are texts: React 18,
 * React 19 and Vue each write other types in their own way.
 */
export function writeAttributes({
  id,
  random,
  title,
  size = DEFAULT_OPTIONS.size,
  ...props
}: Partial<PortreIdProps> & Pick<PortreProps, "random">) {
  const attributes: Record<string, string | undefined> = {
    code: id,
    random: randomAttribute(random),
    size: String(size),
    label: title
  }
  for (const name of SWITCH_NAMES) {
    const value = props[name] ?? DEFAULT_OPTIONS[name]
    attributes[SWITCHES[name]] = value === DEFAULT_OPTIONS[name] ? undefined : String(value)
  }
  return attributes
}
