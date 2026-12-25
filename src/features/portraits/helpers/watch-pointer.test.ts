import { beforeEach, describe, expect, it, vi } from "vitest"

import { gazeTo, watchPointer } from "@/features/portraits/helpers/watch-pointer"

const SIZE = 400

function face(left = 0) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
  const measured = vi
    .spyOn(svg, "getBoundingClientRect")
    .mockReturnValue(new DOMRect(left, 0, SIZE, SIZE))
  const gaze = () => svg.style.getPropertyValue("--gaze-x")
  return { svg, measured, gaze }
}

const move = (clientX: number) =>
  window.dispatchEvent(new MouseEvent("pointermove", { clientX, clientY: SIZE / 2 }))

beforeEach(() => {
  vi.useFakeTimers()
  return () => vi.useRealTimers()
})

describe("gazeTo", () => {
  it("looks all the way from the edge of the face on, and less inside it", () => {
    expect(gazeTo({ x: 900, y: 0 }, SIZE)).toEqual({ x: 7, y: 0 })
    expect(gazeTo({ x: -100, y: 0 }, SIZE).x).toBeCloseTo(-3.5)
    expect(gazeTo({ x: 0, y: 0 }, SIZE)).toEqual({ x: 0, y: 0 })
  })
})

describe("watchPointer", () => {
  it("turns every portrait to the pointer and rests when they are there", () => {
    const [near, far] = [face(), face(2000)]
    const stops = [watchPointer(near.svg), watchPointer(far.svg)]
    move(1000)
    vi.advanceTimersByTime(1000)

    expect([near.gaze(), far.gaze()]).toEqual(["7px", "-7px"])
    expect(vi.getTimerCount()).toBe(0)
    stops.forEach((stop) => stop())
  })

  it("gets there in small steps", () => {
    const { svg, gaze } = face()
    const stop = watchPointer(svg)
    move(1000)
    vi.advanceTimersByTime(17)

    expect(parseFloat(gaze())).toBeGreaterThan(0)
    expect(parseFloat(gaze())).toBeLessThan(7)
    stop()
  })

  it("measures once per frame, however often the mouse reports", () => {
    const { svg, measured } = face()
    const stop = watchPointer(svg)
    for (let x = 500; x < 520; x++) move(x)
    vi.advanceTimersByTime(1000)

    expect(measured).toHaveBeenCalledOnce()
    stop()
  })

  it("looks ahead again and does nothing more once it is stopped", () => {
    const { svg, measured, gaze } = face()
    const stop = watchPointer(svg)
    move(1000)
    stop()
    move(900)
    vi.advanceTimersByTime(1000)

    expect(gaze()).toBe("")
    expect(measured).not.toHaveBeenCalled()
    expect(vi.getTimerCount()).toBe(0)
  })
})
