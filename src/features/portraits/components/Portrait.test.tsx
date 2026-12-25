import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { Portrait } from "@/features/portraits/components/Portrait"
import { BODY_PARTS, PARTS } from "@/features/portraits/constants/parts.constants"
import { DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"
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
        const drawing = renderToStaticMarkup(
          <>
            <Portrait portrait={portrait} />
            <Portrait portrait={portrait} fullBody />
          </>
        )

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

describe("the open background", () => {
  const open = (changes: Partial<PortraitData>, frame: "open" | "popOut" = "open") =>
    renderToStaticMarkup(<Portrait portrait={{ ...DEFAULT_PORTRAIT, ...changes }} frame={frame} />)
  const ground = (drawing: string) =>
    /<rect class="portrait-ground" x="20"[^>]*>/.exec(drawing)?.[0]

  it("lets the character out, and stays the same for every hairstyle and hat", () => {
    const expected = ground(open({}))
    expect(expected).toContain('y="114" width="360" height="266"')

    for (const hair of PARTS.hair) {
      for (const headwear of PARTS.headwear) {
        const drawing = open({ hair, headwear })
        expect(ground(drawing)).toBe(expected)
        expect(drawing).toContain('overflow="visible"')
      }
    }
  })

  it("fills a square together with the hair above it", () => {
    const drawing = open({}, "popOut")

    expect(drawing).toContain('viewBox="20 20 360 360"')
    // As wide as the drawing, and on its lower edge: 114 + 266 = 20 + 360.
    expect(ground(drawing)).toBe(ground(open({})))
  })

  it("cuts the character only at its lower corners", () => {
    expect(/class="portrait-edge" d="([^"]*)"/.exec(open({}))?.[1]).toContain("V314H380A66 66")
  })

  it("is only for the big portrait: the others keep everything inside", () => {
    const closed = renderToStaticMarkup(<Portrait portrait={DEFAULT_PORTRAIT} />)
    expect(closed).toContain('viewBox="20 14 360 360"')
    expect(closed).toContain("M20 294V94A80 80 0 0 1 100 14H300")
    expect(closed).not.toContain("overflow")
  })
})

it("draws a line under white clothes only where it is asked for", () => {
  const hems = (props: { hem?: boolean; clothesColor: "white" | "navy" }) =>
    renderToStaticMarkup(
      <Portrait
        portrait={{ ...DEFAULT_PORTRAIT, clothes: "tee", clothesColor: props.clothesColor }}
        hem={props.hem}
      />
    ).split("-hem)").length - 1

  expect(hems({ hem: true, clothesColor: "white" })).toBe(1)
  expect(hems({ hem: true, clothesColor: "navy" })).toBe(0)
  expect(hems({ clothesColor: "white" })).toBe(0)
})

it("puts a crown on every head, also without hair, but not over headwear", () => {
  const draw = (changes: Partial<PortraitData>) =>
    renderToStaticMarkup(<Portrait portrait={{ ...DEFAULT_PORTRAIT, ...changes }} />)

  for (const hair of PARTS.hair) {
    expect(draw({ hair, hairpin: "crown" }), hair).not.toBe(draw({ hair }))
  }
  expect(draw({ headwear: "cap", hairpin: "crown" })).toBe(draw({ headwear: "cap" }))
})

describe("the full body", () => {
  const body = (changes: Partial<PortraitData>) =>
    renderToStaticMarkup(<Portrait portrait={{ ...DEFAULT_PORTRAIT, ...changes }} fullBody />)

  it.each(BODY_PARTS)("looks different for every option of %s", (part) => {
    expect(new Set(PARTS[part].map((option) => body({ [part]: option }))).size).toBe(
      PARTS[part].length
    )
  })

  it("looks different in all clothes", async () => {
    // The costumes are drawn in a file of their own.
    await loadWardrobe()
    expect(new Set(PARTS.clothes.map((clothes) => body({ clothes }))).size).toBe(
      PARTS.clothes.length
    )
  })

  it("wears overalls down to the shoes", () => {
    expect(body({ clothes: "overalls", bottoms: "skirt", bottomsColor: "red" })).toBe(
      body({ clothes: "overalls" })
    )
  })

  it("changes nothing on the bust", () => {
    const bust = (changes: Partial<PortraitData>) =>
      renderToStaticMarkup(<Portrait portrait={{ ...DEFAULT_PORTRAIT, ...changes }} />)
    for (const part of BODY_PARTS) {
      for (const option of PARTS[part]) expect(bust({ [part]: option })).toBe(bust({}))
    }
  })
})
