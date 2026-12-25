import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { PortraitPlaces } from "@/features/portraits/components/PortraitPlaces"
import { CARD_ART } from "@/features/portraits/constants/gitscout-card.constants"
import { CLOTHES_COLORS, HEADWEAR_COLORS } from "@/features/portraits/constants/palette.constants"
import { PEOPLE } from "@/features/portraits/constants/people.constants"
import { cardRatings } from "@/features/portraits/helpers/card-ratings"
import {
  decodePortrait,
  DEFAULT_PORTRAIT,
  encodePortrait
} from "@/features/portraits/helpers/portrait-code"
import * as m from "@/paraglide/messages.js"

/** Colors that neither the default portrait nor the three ready-made people have. */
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
const yours = () => [0, 4, 5].map((place) => portraits()[place])

it("shows the four places, with the visitor's portrait on the site, on the card and in the shop", () => {
  render(<PortraitPlaces code={RED_FEZ} />)

  expect(screen.getByRole("region", { name: m.places_title() })).toBeInTheDocument()
  expect(screen.getByText(m.places_site())).toBeInTheDocument()
  expect(screen.getByText(m.places_comments())).toBeInTheDocument()
  expect(screen.getByRole("link", { name: /^Gitscout/ })).toBeInTheDocument()
  expect(screen.getByText(m.places_shop())).toBeInTheDocument()
  expect(screen.getAllByText(m.places_soon())).toHaveLength(2)
  expect(portraits()).toHaveLength(6)
  for (const portrait of yours()) expect(portrait?.querySelector(FEZ)).not.toBeNull()
  expect(document.querySelectorAll(`svg:has(${FEZ})`)).toHaveLength(3)
})

it("changes them all with the portrait, and leaves the people in the comments alone", () => {
  const { rerender } = render(<PortraitPlaces code={encodePortrait(DEFAULT_PORTRAIT)} />)
  expect(document.querySelector(FEZ)).toBeNull()
  const others = () =>
    [1, 2, 3].map((place) => portraits()[place]?.innerHTML.replace(/_r_\w+_/g, ""))
  const before = others()

  rerender(<PortraitPlaces code={RED_FEZ} />)

  for (const portrait of yours()) {
    expect(portrait?.querySelector(FEZ)).not.toBeNull()
    // The owner of the shop has a head of the portrait on a body of its own, in the same clothes.
    const person = portrait?.closest(".shop-owner") ?? portrait
    expect(person?.querySelector(`[fill="${CLOTHES_COLORS.red}"]`)).not.toBeNull()
  }
  expect(others()).toEqual(before)
})

it("shows the default portrait for a code nobody has", () => {
  render(<PortraitPlaces code="nobody" />)

  expect(portraits()).toHaveLength(6)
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

it("has three different people in the comments, whoever the visitor is", () => {
  render(<PortraitPlaces code={PEOPLE.find(({ name }) => name === "Merve")?.code} />)

  for (const name of ["Merve", "Ömer", "Asya"]) expect(screen.getByText(name)).toBeInTheDocument()
  const drawings = portraits().map((drawing) => drawing?.innerHTML.replace(/_r_\w+_/g, ""))
  expect(new Set(drawings.slice(1, 4)).size).toBe(3)
})

it("blows the bubble of the card in front of its art, and only once", () => {
  vi.useFakeTimers()
  render(<PortraitPlaces code={undefined} />)
  const photo = yours()[2]?.parentElement
  if (!photo) throw new Error("The card has no portrait")
  const art = document.querySelector(`[d="${CARD_ART.mascot}"]`)
  const inFront = (selector: string) => {
    const parts = document.querySelectorAll(selector)
    expect(parts).not.toHaveLength(0)
    for (const part of parts) {
      expect(photo).not.toContainElement(part as SVGElement)
      expect(art?.compareDocumentPosition(part)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    }
  }

  fireEvent.pointerDown(photo, { isPrimary: true, button: 0 })
  act(() => vi.advanceTimersByTime(1500))
  inFront(".portrait-bubble")
  expect(document.querySelectorAll(".portrait-bubble-tremble")).toHaveLength(1)

  act(() => vi.advanceTimersByTime(1800))
  expect(document.querySelector(".portrait-bubble")).toBeNull()
  inFront(".portrait-pop")
})

const codeOf = (person: string) => PEOPLE.find(({ name }) => name === person)?.code
const ratings = () =>
  ["ACT", "IMP", "COM", "REP", "CON", "EXP"].map((label) =>
    Number(screen.getByText(label).previousElementSibling?.textContent)
  )

it("is the card of the author while their portrait is chosen", () => {
  render(<PortraitPlaces code={codeOf("Ömer")} />)

  expect(screen.getByText("Ömer Gülçiçek")).toBeInTheDocument()
  expect(screen.getByText("80")).toBeInTheDocument()
  expect(ratings()).toEqual([89, 78, 70, 70, 83, 85])
})

it.each(["Asya", undefined])("is the card of the visitor with any other portrait: %s", (person) => {
  render(<PortraitPlaces code={person && codeOf(person)} />)

  expect(screen.getByText(m.places_you())).toBeInTheDocument()
  expect(screen.queryByText("Ömer Gülçiçek")).not.toBeInTheDocument()
  const { stats } = cardRatings(
    encodePortrait(decodePortrait(person && codeOf(person)) ?? DEFAULT_PORTRAIT)
  )
  expect(ratings()).toEqual(stats)
})

it("answers a click on the owner of the shop as well", () => {
  vi.useFakeTimers()
  render(<PortraitPlaces code={undefined} />)
  const animate = vi.fn<Element["animate"]>()
  Element.prototype.animate = animate
  try {
    const owner = yours()[1]?.parentElement
    if (!owner) throw new Error("The shop has no owner")
    fireEvent.click(owner)
    act(() => vi.advanceTimersByTime(100))
  } finally {
    Reflect.deleteProperty(Element.prototype, "animate")
  }

  expect(animate).toHaveBeenCalled()
})

it("opens the shop while it is on the screen", () => {
  const { container } = render(<PortraitPlaces code={undefined} />)

  expect(container.querySelector(".shop")).toHaveAttribute("data-open")
})
