import {
  DEFAULT_OPTIONS,
  NEED_ANIMATION,
  OPTION_ORDER
} from "@/features/portraits/constants/portre-options.constants"
import type { PortreOptions } from "@/features/portraits/types/portre.types"

/** An empty text is an option that is not in the code. */
export type OptionTexts = Record<keyof PortreOptions, string>

/** Only what is different from the default is written, and nothing that has no effect. */
export function optionTexts(options: PortreOptions): OptionTexts {
  const text = (name: keyof PortreOptions) => {
    const value = options[name]
    if (value === DEFAULT_OPTIONS[name]) return ""
    if (!options.animated && NEED_ANIMATION.includes(name)) return ""
    return value === true ? name : `${name}={${value}}`
  }
  return Object.fromEntries(OPTION_ORDER.map((name) => [name, text(name)])) as OptionTexts
}

export function portreCode(id: string, options: PortreOptions) {
  const texts = optionTexts(options)
  const lines = [`id="${id}"`, ...OPTION_ORDER.map((name) => texts[name]).filter(Boolean)]
  return `import { Portre } from "portre"\n\n<Portre\n${lines.map((line) => `  ${line}\n`).join("")}/>`
}

/**
 * One key press on the way from the shown texts to the new ones. Whatever has to go is deleted
 * first, so the code never has more lines than its box has room for. The same object when done.
 */
export function typeStep(shown: OptionTexts, goal: OptionTexts): OptionTexts {
  const deletes = OPTION_ORDER.some((name) => !goal[name].startsWith(shown[name]))
  let changed = false
  const next = { ...shown }
  for (const name of OPTION_ORDER) {
    if (shown[name] === goal[name]) continue
    if (goal[name].startsWith(shown[name])) {
      if (deletes) continue
      next[name] = goal[name].slice(0, shown[name].length + 1)
    } else next[name] = shown[name].slice(0, -1)
    changed = true
  }
  return changed ? next : shown
}
