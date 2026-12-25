import { fireEvent, render } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { useCardTilt } from "@/features/portraits/hooks/use-card-tilt"

function Card() {
  const ref = useCardTilt<HTMLDivElement>()
  return (
    <div ref={ref} data-testid="card">
      <div className="card-tilt-inner">
        <div className="card-light" />
      </div>
    </div>
  )
}

const mayTilt = (matches: boolean) =>
  vi
    .spyOn(window, "matchMedia")
    .mockReturnValue(Object.assign(new EventTarget(), { matches }) as MediaQueryList)

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

function setup() {
  const { getByTestId } = render(<Card />)
  const card = getByTestId("card")
  vi.spyOn(card, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 320, 480))
  const inner = card.querySelector<HTMLElement>(".card-tilt-inner")
  const light = card.querySelector<HTMLElement>(".card-light")
  if (!inner || !light) throw new Error("The card is not complete")
  return { card, inner, light }
}

it("turns to the mouse once per frame, and back when it leaves", () => {
  mayTilt(true)
  const { card, inner, light } = setup()

  fireEvent.pointerMove(card, { pointerType: "mouse", clientX: 10, clientY: 10 })
  fireEvent.pointerMove(card, { pointerType: "mouse", clientX: 320, clientY: 0 })
  expect(inner.style.transform).toBe("")
  vi.advanceTimersToNextFrame()
  expect(inner.style.transform).toBe("rotateX(8.00deg) rotateY(10.00deg)")
  expect(light.style.getPropertyValue("--light-x")).toBe("100.0%")
  // The loop does not go on by itself.
  expect(vi.getTimerCount()).toBe(0)

  fireEvent.pointerLeave(card)
  expect(inner.style.transform).toBe("")
  expect(light.style.getPropertyValue("--light-x")).toBe("")
  expect(card).not.toHaveAttribute("data-tilting")
})

it.each([
  ["a finger", "touch", true],
  ["somebody who wants less motion", "mouse", false]
])("stays flat for %s", (_, pointerType, matches) => {
  mayTilt(matches)
  const { card, inner } = setup()

  fireEvent.pointerMove(card, { pointerType, clientX: 320, clientY: 0 })
  vi.advanceTimersToNextFrame()

  expect(inner.style.transform).toBe("")
})
