import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { PortraitPlaces } from "@/features/portraits/components/PortraitPlaces"
import { CLOTHES_COLORS, HEADWEAR_COLORS } from "@/features/portraits/constants/palette.constants"
import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import * as m from "@/paraglide/messages.js"

/** Colors that neither the default portrait nor the two ready-made people have. */
const RED_FEZ = encodePortrait({
  ...DEFAULT_PORTRAIT,
  headwear: "fez",
  headwearColor: "lilac",
  clothesColor: "red"
})
const FEZ = `[fill="${HEADWEAR_COLORS.lilac.base}"]`

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(private readonly report: (entries: { isIntersecting: boolean }[]) => void) {}
      observe() {
        this.report([{ isIntersecting: true }])
      }
      disconnect() {}
    }
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
  window.history.replaceState({}, "", "/")
})

/** The drawings in the order of the page, without the layers of the card. */
const portraits = () =>
  [...document.querySelectorAll(".portrait-character")].map((drawing) => drawing.closest("svg"))
const yours = () => [0, 2, 4].map((place) => portraits()[place])

it("shows the three places, with the visitor's portrait in each of them", () => {
  render(<PortraitPlaces code={RED_FEZ} />)

  expect(screen.getByRole("region", { name: m.places_title() })).toBeInTheDocument()
  expect(screen.getByText(m.places_site())).toBeInTheDocument()
  expect(screen.getByText(m.places_comments())).toBeInTheDocument()
  expect(screen.getByRole("link", { name: /^Gitscout/ })).toBeInTheDocument()
  expect(portraits()).toHaveLength(5)
  for (const portrait of yours()) expect(portrait?.querySelector(FEZ)).not.toBeNull()
  expect(document.querySelectorAll(`svg:has(${FEZ})`)).toHaveLength(3)
})

it("changes all three with the portrait, and leaves the other two people alone", () => {
  const { rerender } = render(<PortraitPlaces code={encodePortrait(DEFAULT_PORTRAIT)} />)
  expect(document.querySelector(FEZ)).toBeNull()
  const others = () => [1, 3].map((place) => portraits()[place]?.getAttribute("viewBox"))
  const before = others()

  rerender(<PortraitPlaces code={RED_FEZ} />)

  for (const portrait of yours()) {
    expect(portrait?.querySelector(FEZ)).not.toBeNull()
    expect(portrait?.querySelector(`[fill="${CLOTHES_COLORS.red}"]`)).not.toBeNull()
  }
  expect(others()).toEqual(before)
})

it("shows the default portrait for a code nobody has", () => {
  render(<PortraitPlaces code="nobody" />)

  expect(portraits()).toHaveLength(5)
  expect(document.querySelector(".portrait-float")).toBeNull()
})

it.each([
  ["/", "https://gitscout.io"],
  ["/tr", "https://gitscout.io/tr"]
])("links to Gitscout in the language of %s", (path, href) => {
  window.history.replaceState({}, "", path)
  render(<PortraitPlaces code={undefined} />)

  expect(screen.getByRole("link")).toHaveAttribute("href", href)
})

it("answers a click, and offers nothing to the keyboard or a screen reader", () => {
  vi.useFakeTimers()
  render(<PortraitPlaces code={undefined} />)
  const animate = vi.fn<Element["animate"]>()
  Element.prototype.animate = animate
  try {
    const card = yours()[2]?.parentElement
    if (!card) throw new Error("The card has no portrait")
    fireEvent.click(card)
    act(() => vi.advanceTimersByTime(100))
  } finally {
    Reflect.deleteProperty(Element.prototype, "animate")
  }

  expect(animate).toHaveBeenCalled()
  expect(screen.queryByRole("button")).not.toBeInTheDocument()
  expect(screen.queryByRole("img")).not.toBeInTheDocument()
  expect(document.querySelectorAll("a, button, [tabindex]")).toHaveLength(1)
})
