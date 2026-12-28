import { useState } from "react"

import { act, fireEvent, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { Portrait } from "@/features/portraits/components/Portrait"
import { PortraitBeard } from "@/features/portraits/components/PortraitBeard"
import { PortraitStudio } from "@/features/portraits/components/PortraitStudio"
import { isCostume } from "@/features/portraits/constants/costumes.constants"
import { EXPRESSIONS } from "@/features/portraits/constants/expressions.constants"
import { PARTS } from "@/features/portraits/constants/parts.constants"
import { SNIPPET_ID } from "@/features/portraits/constants/portre-options.constants"
import {
  decodePortrait,
  DEFAULT_PORTRAIT,
  encodePortrait
} from "@/features/portraits/helpers/portrait-code"
import * as m from "@/paraglide/messages.js"
import { renderWithProviders } from "@/test/render"

const lastPortrait = (onCodeChange: ReturnType<typeof vi.fn<(code: string) => void>>) =>
  decodePortrait(onCodeChange.mock.lastCall?.[0]) ?? DEFAULT_PORTRAIT

it("puts the headscarf on from the clothes tab and keeps the hair for later", async () => {
  const onCodeChange = vi.fn<(code: string) => void>()
  const user = userEvent.setup()
  const code = encodePortrait({ ...DEFAULT_PORTRAIT, hair: "long" })
  renderWithProviders(<PortraitStudio code={code} onCodeChange={onCodeChange} />)

  await user.click(screen.getByRole("tab", { name: "Clothes" }))
  await user.click(await screen.findByRole("radio", { name: "Headscarf" }))

  expect(lastPortrait(onCodeChange)).toMatchObject({ headwear: "headscarf", hair: "long" })
})

it.each([
  ["Fez", "fez", "red"],
  ["Turban", "turban", "white"],
  ["Beanie", "beanie", "navy"]
])("puts the %s on in the color it is known for, if any", async (name, headwear, headwearColor) => {
  const onCodeChange = vi.fn<(code: string) => void>()
  const user = userEvent.setup()
  const code = encodePortrait({ ...DEFAULT_PORTRAIT, headwear: "cap", headwearColor: "navy" })
  renderWithProviders(<PortraitStudio code={code} onCodeChange={onCodeChange} />)

  await user.click(screen.getByRole("tab", { name: "Clothes" }))
  await user.click(await screen.findByRole("radio", { name }))

  expect(lastPortrait(onCodeChange)).toMatchObject({ headwear, headwearColor })
})

it.each([
  [
    "Clothes",
    "Suit",
    "White",
    { clothes: "suit", clothesColor: "black", bottomsColor: "black" },
    { clothesColor: "white" }
  ],
  [
    "Accessories",
    "Crown",
    "Gold",
    { hairpin: "crown", accessoryColor: "pearl" },
    { accessoryColor: "gold" }
  ]
] as const)(
  "%s: picks the %s in its own color, also without hair, and lets the color change",
  async (tab, name, color, picked, recolored) => {
    const onCodeChange = vi.fn<(code: string) => void>()
    const user = userEvent.setup()
    const before = {
      ...DEFAULT_PORTRAIT,
      hair: "bald",
      clothesColor: "navy",
      accessoryColor: "gold"
    } as const
    const { rerender } = renderWithProviders(
      <PortraitStudio code={encodePortrait(before)} onCodeChange={onCodeChange} />
    )

    await user.click(screen.getByRole("tab", { name: tab }))
    await user.click(await screen.findByRole("radio", { name }))
    expect(lastPortrait(onCodeChange)).toEqual({ ...before, ...picked })

    rerender(<PortraitStudio code={onCodeChange.mock.lastCall?.[0]} onCodeChange={onCodeChange} />)
    const swatches = tab === "Clothes" ? "Clothes color" : "Jewelry color"
    await user.click(
      within(screen.getByRole("group", { name: swatches })).getByRole("radio", { name: color })
    )
    expect(lastPortrait(onCodeChange)).toEqual({ ...before, ...picked, ...recolored })
  }
)

it("takes the headscarf off when a hairstyle is picked, even the one under it", async () => {
  const onCodeChange = vi.fn<(code: string) => void>()
  const user = userEvent.setup()
  const code = encodePortrait({ ...DEFAULT_PORTRAIT, headwear: "headscarf" })
  renderWithProviders(<PortraitStudio code={code} onCodeChange={onCodeChange} />)

  await user.click(screen.getByRole("tab", { name: "Hair" }))
  await user.click(await screen.findByRole("radio", { name: "Short" }))

  expect(lastPortrait(onCodeChange)).toMatchObject({ headwear: "none", hair: "short" })
})

it("grays out jewelry and earbuds under a headscarf, but not headphones around the neck", async () => {
  const onCodeChange = vi.fn<(code: string) => void>()
  const user = userEvent.setup()
  const code = encodePortrait({
    ...DEFAULT_PORTRAIT,
    headwear: "headscarf",
    earrings: "hoop",
    headphones: "earbuds"
  })
  const { rerender } = renderWithProviders(
    <PortraitStudio code={code} onCodeChange={onCodeChange} />
  )

  await user.click(screen.getByRole("tab", { name: "Accessories" }))

  const hoop = await screen.findByRole("radio", { name: "Hoops" })
  expect(screen.getByRole("group", { name: "Earrings" })).toBeDisabled()
  expect(hoop).toBeDisabled()
  expect(hoop).not.toBeChecked()
  expect(hoop).toHaveAccessibleDescription("Not available with a headscarf")
  await user.click(hoop)
  expect(onCodeChange).not.toHaveBeenCalled()

  expect(screen.getByRole("group", { name: "Headphones" })).toBeEnabled()
  const earbuds = screen.getByRole("radio", { name: "Wireless earbuds" })
  expect(earbuds).toBeDisabled()
  expect(earbuds).not.toBeChecked()
  await user.click(screen.getByRole("radio", { name: "Headphones around the neck" }))
  expect(lastPortrait(onCodeChange)).toMatchObject({
    headwear: "headscarf",
    headphones: "overEar",
    earrings: "hoop"
  })

  const uncovered = encodePortrait({
    ...DEFAULT_PORTRAIT,
    ...decodePortrait(code),
    headwear: "none"
  })
  rerender(<PortraitStudio code={uncovered} onCodeChange={onCodeChange} />)
  expect(screen.getByRole("radio", { name: "Hoops" })).toBeChecked()
  expect(screen.getByRole("radio", { name: "Wireless earbuds" })).toBeChecked()
})

it("keeps a beanie on when a hairstyle is picked, and takes a bonnet off", async () => {
  const user = userEvent.setup()

  for (const [headwear, expected] of [
    ["beanie", "beanie"],
    ["bonnet", "none"]
  ] as const) {
    const onCodeChange = vi.fn<(code: string) => void>()
    const code = encodePortrait({ ...DEFAULT_PORTRAIT, headwear })
    const { unmount } = renderWithProviders(
      <PortraitStudio code={code} onCodeChange={onCodeChange} />
    )

    await user.click(screen.getByRole("tab", { name: "Hair" }))
    await user.click(await screen.findByRole("radio", { name: "Long" }))

    expect(lastPortrait(onCodeChange)).toMatchObject({ headwear: expected, hair: "long" })
    unmount()
  }
})

it("shows a low ponytail under a bonnet, and takes the bonnet off for any other hairstyle", async () => {
  const onCodeChange = vi.fn<(code: string) => void>()
  const user = userEvent.setup()
  const code = encodePortrait({ ...DEFAULT_PORTRAIT, headwear: "bonnet", hair: "lowPonytail" })
  renderWithProviders(<PortraitStudio code={code} onCodeChange={onCodeChange} />)

  await user.click(screen.getByRole("tab", { name: "Hair" }))
  expect(await screen.findByRole("radio", { name: "Low ponytail" })).toBeChecked()
  await user.click(screen.getByRole("radio", { name: "Long" }))

  expect(lastPortrait(onCodeChange)).toMatchObject({ headwear: "none", hair: "long" })
})

it("grays out the hairpin with a cap, and offers earrings with headphones around the neck", async () => {
  const user = userEvent.setup()
  const code = encodePortrait({ ...DEFAULT_PORTRAIT, headwear: "cap", headphones: "overEar" })
  renderWithProviders(<PortraitStudio code={code} onCodeChange={vi.fn()} />)

  await user.click(screen.getByRole("tab", { name: "Accessories" }))

  expect(await screen.findByRole("group", { name: "Earrings" })).toBeEnabled()
  expect(screen.getByRole("group", { name: "Hairpin" })).toBeDisabled()
})

it("keeps every section in its place, whatever the portrait wears", async () => {
  const user = userEvent.setup()
  const plain = { ...DEFAULT_PORTRAIT, hair: "bald", eyes: "dot" } as const
  const sections = async (portrait: typeof DEFAULT_PORTRAIT) => {
    const { unmount } = renderWithProviders(
      <PortraitStudio code={encodePortrait(portrait)} onCodeChange={vi.fn()} />
    )
    const counts: string[] = []
    for (const tab of ["Face", "Hair", "Clothes", "Accessories", "Body"]) {
      await user.click(screen.getByRole("tab", { name: tab }))
      const panel = await screen.findByRole("tabpanel", { name: tab })
      const groups = within(panel).getAllByRole("group")
      counts.push(...groups.map((group) => String(within(group).getAllByRole("radio").length)))
    }
    unmount()
    return counts
  }

  const expected = await sections(DEFAULT_PORTRAIT)
  expect(expected).toHaveLength(Object.keys(PARTS).length)
  expect(await sections(plain)).toEqual(expected)
  expect(await sections({ ...plain, headwear: "headscarf" })).toEqual(expected)
})

it("grays out the eye color while the eyes are dots and brings it back with other eyes", async () => {
  const onCodeChange = vi.fn<(code: string) => void>()
  const user = userEvent.setup()
  const code = encodePortrait({ ...DEFAULT_PORTRAIT, eyes: "dot", eyeColor: "green" })
  const { rerender } = renderWithProviders(
    <PortraitStudio code={code} onCodeChange={onCodeChange} />
  )

  expect(screen.getByRole("group", { name: "Eye color" })).toBeDisabled()
  expect(screen.getByRole("radio", { name: "Green" })).not.toBeChecked()

  await user.click(
    within(screen.getByRole("group", { name: "Eyes" })).getByRole("radio", { name: "Round" })
  )
  const next = onCodeChange.mock.lastCall?.[0]
  expect(decodePortrait(next)).toMatchObject({ eyes: "round", eyeColor: "green" })

  rerender(<PortraitStudio code={next} onCodeChange={onCodeChange} />)
  expect(screen.getByRole("group", { name: "Eye color" })).toBeEnabled()
  const colors = within(screen.getByRole("group", { name: "Eye color" }))
  expect(colors.getByRole("radio", { name: "Green" })).toBeChecked()
})

it("grays out the face shape and the clothes under a headscarf", async () => {
  const user = userEvent.setup()
  const code = encodePortrait({ ...DEFAULT_PORTRAIT, headwear: "headscarf" })
  renderWithProviders(<PortraitStudio code={code} onCodeChange={vi.fn()} />)

  expect(screen.getByRole("group", { name: "Skin" })).toBeEnabled()
  expect(screen.getByRole("group", { name: "Face" })).toBeDisabled()

  await user.click(screen.getByRole("tab", { name: "Clothes" }))
  expect(await screen.findByRole("group", { name: "Clothes color" })).toBeEnabled()
  expect(screen.getByRole("group", { name: "Clothes" })).toBeDisabled()
})

it.each(PARTS.beard.filter((beard) => !isCostume("beard", beard)))(
  "offers every face shape with this beard: %s",
  async (beard) => {
    const onCodeChange = vi.fn<(code: string) => void>()
    const user = userEvent.setup()
    const code = encodePortrait({ ...DEFAULT_PORTRAIT, beard })
    renderWithProviders(<PortraitStudio code={code} onCodeChange={onCodeChange} />)

    const faces = within(screen.getByRole("group", { name: "Face" })).getAllByRole("radio")
    expect(faces).toHaveLength(PARTS.face.length)
    expect(faces[0]).toBeChecked()

    for (const [index, face] of PARTS.face.entries()) {
      const option = faces[index]
      if (index === 0 || !option) continue
      await user.click(option)
      expect(lastPortrait(onCodeChange)).toMatchObject({ face, beard })
    }
  }
)

it("draws a full beard in another shape on every face", () => {
  const outlines = PARTS.face.map((face) => {
    const { container, unmount } = renderWithProviders(
      <svg>
        <PortraitBeard
          beard="full"
          color="black"
          face={face}
          expression={EXPRESSIONS.calm}
          tucked={false}
          layer="beard"
        />
      </svg>
    )
    const outline = container.querySelector("path")?.getAttribute("d")
    unmount()
    return outline
  })

  expect(new Set(outlines).size).toBe(PARTS.face.length)
})

it("jumps part by part on a click, only in the big portrait, and not with reduced motion", () => {
  const animate = vi.fn<Element["animate"]>()
  const moved = () => animate.mock.contexts as Element[]
  Element.prototype.animate = animate
  const matchMedia = vi.spyOn(window, "matchMedia")
  try {
    for (const reduced of [true, false]) {
      matchMedia.mockReturnValue(
        Object.assign(new EventTarget(), { matches: reduced }) as MediaQueryList
      )
      const { unmount } = renderWithProviders(
        <PortraitStudio code={encodePortrait(DEFAULT_PORTRAIT)} onCodeChange={vi.fn()} />
      )
      const button = screen.getByRole("button", { name: m.studio_portrait_label() })
      fireEvent.click(button)
      if (reduced) expect(moved()).toHaveLength(0)
      else {
        const parts = new Set(moved().map((element) => element.classList[0]))
        expect(parts).toContain("portrait-character")
        expect(parts).toContain("portrait-head")
        expect(parts).toContain("portrait-hair")
        expect(moved().every((element) => button.contains(element))).toBe(true)
      }
      unmount()
    }
  } finally {
    matchMedia.mockRestore()
    Reflect.deleteProperty(Element.prototype, "animate")
  }
})

it("draws the headscarf over a covered top when the clothes are sleeveless", () => {
  const draw = (clothes: "sleeveless" | "tee") => {
    const { container, unmount } = renderWithProviders(
      <Portrait portrait={{ ...DEFAULT_PORTRAIT, headwear: "headscarf", clothes }} />
    )
    const paths = Array.from(container.querySelectorAll("path"), (path) => path.getAttribute("d"))
    unmount()
    return paths
  }

  expect(draw("sleeveless")).toEqual(draw("tee"))
})

it("puts the ready-made portraits after the options", () => {
  renderWithProviders(
    <PortraitStudio code={encodePortrait(DEFAULT_PORTRAIT)} onCodeChange={vi.fn()}>
      <p>People</p>
    </PortraitStudio>
  )

  expect(screen.getByText("People").compareDocumentPosition(screen.getByRole("tablist"))).toBe(
    Node.DOCUMENT_POSITION_PRECEDING
  )
})

it("starts another tab from its top when the tab bar is stuck", async () => {
  const user = userEvent.setup()
  const scrollBy = vi.spyOn(window, "scrollBy").mockImplementation(() => {})
  renderWithProviders(
    <PortraitStudio code={encodePortrait(DEFAULT_PORTRAIT)} onCodeChange={vi.fn()} />
  )
  const list = screen.getByRole("tablist")

  await user.click(screen.getByRole("tab", { name: "Hair" }))
  expect(scrollBy).not.toHaveBeenCalled()

  vi.spyOn(list, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 300, 300, 44))
  await user.click(screen.getByRole("tab", { name: "Clothes" }))
  expect(scrollBy).toHaveBeenCalledWith({ top: -300, behavior: "instant" })

  scrollBy.mockRestore()
})

it("shows the ghost for a code nobody has, until something is chosen", async () => {
  const onCodeChange = vi.fn<(code: string) => void>()
  const user = userEvent.setup()
  const { rerender } = renderWithProviders(
    <PortraitStudio code="nobody-here" onCodeChange={onCodeChange} />
  )

  expect(screen.getByRole("img", { name: m.ghost_label() })).toBeInTheDocument()
  expect(screen.getByText(m.ghost_message())).toBeInTheDocument()
  expect(screen.queryByRole("radio", { checked: true })).not.toBeInTheDocument()

  // The default option too: it is not selected, so it can be chosen.
  await user.click(
    within(screen.getByRole("group", { name: "Face" })).getByRole("radio", { name: "Round" })
  )
  expect(onCodeChange).toHaveBeenLastCalledWith(encodePortrait(DEFAULT_PORTRAIT))

  await user.click(screen.getByRole("button", { name: m.studio_shuffle() }))
  expect(decodePortrait(onCodeChange.mock.lastCall?.[0])).not.toBeNull()

  rerender(<PortraitStudio code={onCodeChange.mock.lastCall?.[0]} onCodeChange={onCodeChange} />)
  expect(screen.getByRole("img", { name: m.studio_portrait_label() })).toBeInTheDocument()
  expect(screen.queryByText(m.ghost_message())).not.toBeInTheDocument()
})

it("shows the whole body on its own tab only, there and in the options", async () => {
  const onCodeChange = vi.fn<(code: string) => void>()
  const user = userEvent.setup()
  renderWithProviders(
    <PortraitStudio code={encodePortrait(DEFAULT_PORTRAIT)} onCodeChange={onCodeChange} />
  )
  const legs = () => document.querySelectorAll(".portrait-leg-left").length
  expect(legs()).toBe(0)

  await user.click(screen.getByRole("tab", { name: "Body" }))
  const heights = within(await screen.findByRole("group", { name: "Height" }))
  // The large one, three heights, three builds, five bottoms and five pairs of shoes.
  expect(legs()).toBe(17)
  await user.click(heights.getByRole("radio", { name: "Tall" }))
  expect(lastPortrait(onCodeChange).height).toBe("tall")

  await user.click(screen.getByRole("tab", { name: "Hair" }))
  await vi.waitFor(() => expect(legs()).toBe(0))
})

it("copies the ID, says so, and leaves the ghost without one", async () => {
  const onCopy = vi.fn()
  const user = userEvent.setup()
  const code = encodePortrait({ ...DEFAULT_PORTRAIT, height: "tall" })
  const { rerender } = renderWithProviders(
    <PortraitStudio code={code} onCodeChange={vi.fn()} onCopy={onCopy} />
  )

  await user.click(screen.getByRole("button", { name: m.studio_copy_id() }))
  expect(await navigator.clipboard.readText()).toBe(code)
  expect(onCopy).toHaveBeenCalledOnce()
  expect(screen.getByRole("button", { name: m.snippet_copied() })).toBeInTheDocument()

  rerender(<PortraitStudio code="nobody" onCodeChange={vi.fn()} onCopy={onCopy} />)
  await vi.waitFor(
    () => expect(screen.getByRole("button", { name: m.studio_copy_id() })).toBeDisabled(),
    3000
  )
})

describe("after copying the ID", () => {
  const scroll = vi.fn()

  beforeEach(() => {
    scroll.mockReset()
    // The test browser has no layout, and no such method either.
    Element.prototype.scrollIntoView = scroll
    vi.useFakeTimers({ shouldAdvanceTime: true })
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  const copyId = async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    renderWithProviders(
      <>
        <PortraitStudio code={encodePortrait(DEFAULT_PORTRAIT)} onCodeChange={vi.fn()} />
        <div id={SNIPPET_ID} />
      </>
    )
    await user.click(screen.getByRole("button", { name: m.studio_copy_id() }))
    await screen.findByRole("button", { name: m.snippet_copied() })
    expect(scroll).not.toHaveBeenCalled()
    return user
  }

  it("shows the code once the portrait has cheered", async () => {
    await copyId()
    await act(() => vi.advanceTimersByTimeAsync(1500))
    expect(scroll).toHaveBeenCalledOnce()
  })

  it("stays where the visitor is when they go on", async () => {
    const user = await copyId()
    await user.click(screen.getByRole("tab", { name: "Hair" }))
    await act(() => vi.advanceTimersByTimeAsync(1500))
    expect(scroll).not.toHaveBeenCalled()
  })
})

it("shows the shoes from close up in a square, also under a long skirt", async () => {
  const user = userEvent.setup()
  const code = encodePortrait({ ...DEFAULT_PORTRAIT, bottoms: "longSkirt" })
  renderWithProviders(<PortraitStudio code={code} onCodeChange={() => {}} />)

  await user.click(screen.getByRole("tab", { name: "Body" }))
  const shoes = await screen.findByRole("group", { name: "Shoes" })
  const drawings = [...shoes.querySelectorAll("svg")]

  expect(drawings).toHaveLength(5)
  for (const drawing of drawings) {
    const [, , width, height] = drawing.getAttribute("viewBox")?.split(" ") ?? []
    expect(width).toBe(height)
    expect(drawing.querySelector(".portrait-skirt")).toBeNull()
  }
})

it("takes a choice back and brings it again from the keyboard", async () => {
  const user = userEvent.setup()
  function Studio() {
    const [code, setCode] = useState<string>()
    return <PortraitStudio code={code} onCodeChange={setCode} />
  }
  renderWithProviders(<Studio />)
  const heart = () => screen.getByRole("radio", { name: "Heart" })

  await user.click(heart())
  expect(heart()).toBeChecked()

  await user.keyboard("{Control>}z{/Control}")
  expect(heart()).not.toBeChecked()

  await user.keyboard("{Control>}{Shift>}z{/Shift}{/Control}")
  expect(heart()).toBeChecked()
})
