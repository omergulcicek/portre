import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { Portrait } from "@/features/portraits/components/Portrait"
import { PARTS } from "@/features/portraits/constants/parts.constants"
import { DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import type { PartName, Portrait as PortraitData } from "@/features/portraits/types/portrait.types"

const PART_NAMES = Object.keys(PARTS) as PartName[]

/** The pairs of parts are shared out over tests that each stay short. */
const pairs = PART_NAMES.flatMap((first, index) =>
  PART_NAMES.slice(index + 1).map((second) => [first, second] as const)
)

describe("every two options together", () => {
  it.each(pairs)("draws %s with %s", (first, second) => {
    for (const one of PARTS[first]) {
      for (const other of PARTS[second]) {
        const portrait: PortraitData = { ...DEFAULT_PORTRAIT, [first]: one, [second]: other }
        const drawing = renderToStaticMarkup(<Portrait portrait={portrait} />)

        expect(drawing).not.toMatch(/NaN|undefined|null|Infinity/)
      }
    }
  })
})

it("covers the clothes with a hood, but keeps the face and the front of the hair", () => {
  const draw = (changes: Partial<PortraitData>) =>
    renderToStaticMarkup(
      <Portrait portrait={{ ...DEFAULT_PORTRAIT, headwear: "hood", ...changes }} />
    )

  expect(draw({ clothes: "jacket", clothesColor: "red" })).toBe(draw({}))
  expect(draw({ hair: "long" })).not.toBe(draw({}))
  expect(draw({ beard: "full" })).not.toBe(draw({}))
})

it("clips the eyes only where they move, because every clip is one more thing to paint", () => {
  const clips = (animated: boolean) =>
    renderToStaticMarkup(<Portrait portrait={DEFAULT_PORTRAIT} animated={animated} />).split(
      "<clipPath"
    ).length - 1

  expect(clips(true) - clips(false)).toBe(2)
})
