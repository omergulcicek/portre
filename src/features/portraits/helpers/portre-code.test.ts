import { expect, it } from "vitest"

import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"
import { optionTexts, portreCode, typeStep } from "@/features/portraits/helpers/portre-code"

it("writes nothing but the code of the portrait for the defaults", () => {
  expect(portreCode("b0", DEFAULT_OPTIONS)).toBe(
    'import { Portre } from "portre"\n\n<Portre\n  id="b0"\n/>'
  )
})

it("leaves out what has no effect without animation", () => {
  const options = { ...DEFAULT_OPTIONS, animated: false, blink: false, reactions: false, size: 64 }

  expect(portreCode("b0", options)).toContain('  id="b0"\n  size={64}\n  animated={false}\n/>')
})

it("deletes before it writes, a letter at a time", () => {
  const goal = optionTexts({ ...DEFAULT_OPTIONS, size: 64 })
  let shown = optionTexts({ ...DEFAULT_OPTIONS, popOut: true })
  const steps: string[] = []
  for (let next = typeStep(shown, goal); next !== shown; next = typeStep(shown, goal)) {
    shown = next
    steps.push(shown.popOut + shown.size)
  }

  expect(steps.slice(0, 8)).toEqual(["popOu", "popO", "pop", "po", "p", "", "s", "si"])
  expect(shown).toEqual(goal)
})
