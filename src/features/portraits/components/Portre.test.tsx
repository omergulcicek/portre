import { act, fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { Portre } from "@/features/portraits/components/Portre"
import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import type { PortreProps } from "@/features/portraits/types/portre.types"

const id = encodePortrait(DEFAULT_PORTRAIT)

beforeEach(() => {
  // The eyes move in the next frame.
  vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"] })
  // jsdom measures nothing, and nobody sees a portrait without a size move its eyes.
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({
    ...{ x: 0, y: 0, left: 0, top: 0, right: 160, bottom: 160, width: 160, height: 160 },
    toJSON: () => ({})
  })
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
  return () => {
    vi.mocked(Element.prototype.getBoundingClientRect).mockRestore()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  }
})

function show(props: Partial<PortreProps> = {}) {
  const { container } = render(<Portre id={id} title="Me" {...props} />)
  const svg = container.querySelector("svg")
  fireEvent.pointerMove(window, { clientX: 500, clientY: 500 })
  vi.advanceTimersByTime(50)
  return {
    svg,
    box: container.firstElementChild,
    follows: svg?.style.getPropertyValue("--gaze-x") !== "",
    blinks: container.querySelector(".portrait-blink") !== null
  }
}

describe("Portre", () => {
  it("follows, blinks and answers unless it is told not to", () => {
    const { box, follows, blinks } = show()

    expect({ follows, blinks }).toEqual({ follows: true, blinks: true })
    expect(box).toHaveStyle({ width: "160px", height: "160px" })
    expect(screen.getByRole("button", { name: "Me" })).toBeInTheDocument()
  })

  it("turns each of them off on its own", () => {
    expect(show({ followPointer: false })).toMatchObject({ follows: false, blinks: true })
    expect(show({ blink: false })).toMatchObject({ follows: true, blinks: false })
  })

  it("is a picture without reactions", () => {
    expect(show({ reactions: false })).toMatchObject({ follows: true, blinks: true })

    expect(screen.queryByRole("button")).not.toBeInTheDocument()
    expect(screen.getByRole("img", { name: "Me" })).toBeInTheDocument()
  })

  it("is a still picture without animation", () => {
    expect(show({ animated: false })).toMatchObject({ follows: false, blinks: false })

    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })

  it("keeps its size when the hair comes out of the square", () => {
    const { svg, box } = show({ popOut: true, size: 64 })

    expect(box).toHaveStyle({ width: "64px", height: "64px" })
    expect(svg).toHaveAttribute("overflow", "visible")
  })

  it("shows the whole body, as high as its size", () => {
    const { svg, box } = show({ fullBody: true, size: 200 })

    expect(box).toHaveStyle({ width: "120px", height: "200px" })
    expect(svg?.querySelector(".portrait-leg-left")).toBeInTheDocument()
    expect(show({ id: "nobody", fullBody: true, size: 200 }).box).toHaveStyle({ width: "120px" })
  })

  it("keeps the background behind the whole body, and the head can rise out of it", () => {
    const top = (svg: Element | null | undefined) =>
      Number(svg?.querySelector("rect[rx][fill]")?.getAttribute("y"))
    const closed = show({ fullBody: true, animated: false }).svg
    const popOut = show({ fullBody: true, popOut: true, animated: false }).svg

    expect(closed).not.toHaveAttribute("overflow")
    expect(popOut).toHaveAttribute("overflow", "visible")
    expect(top(popOut)).toBeGreaterThan(top(closed))
  })

  it("zooms from the bust to the body in one move, and keeps only the body", () => {
    const { container, rerender } = render(<Portre id={id} />)
    const svg = container.querySelector("svg")
    const parts = () =>
      ["bust", "leg-left"].map((name) => !!svg?.querySelector(`.portrait-${name}`))
    expect(parts()).toEqual([true, false])

    rerender(<Portre id={id} fullBody />)
    expect(svg).toHaveAttribute("viewBox", "20 14 360 360")
    expect(parts()).toEqual([true, true])
    act(() => vi.advanceTimersByTime(210))
    const height = Number(svg?.getAttribute("viewBox")?.split(" ")[3])
    expect(height).toBeGreaterThan(360)
    expect(height).toBeLessThan(600)

    act(() => vi.advanceTimersByTime(400))
    expect(svg).toHaveAttribute("viewBox", "20 14 360 600")
    expect(parts()).toEqual([false, true])
  })

  describe("with a code nobody has", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
    beforeEach(() => warn.mockClear())

    it("is a ghost that lives like a portrait", () => {
      const { svg, box, follows, blinks } = show({ id: "nobody", popOut: true, size: 64 })

      expect(svg?.querySelector(".portrait-float")).toBeInTheDocument()
      expect({ follows, blinks }).toEqual({ follows: true, blinks: true })
      expect(box).toHaveStyle({ width: "64px", height: "64px" })
      expect(svg).toHaveAttribute("overflow", "visible")
      expect(screen.getByRole("button", { name: "Me" })).toBeInTheDocument()
    })

    it("stands still without animation, and does each thing only if it may", () => {
      const still = show({ id: "nobody", animated: false })
      expect(still).toMatchObject({ follows: false, blinks: false })
      expect(still.svg?.querySelector(".portrait-float")).not.toBeInTheDocument()

      expect(show({ id: "nobody", followPointer: false }).follows).toBe(false)
      expect(show({ id: "nobody", blink: false }).blinks).toBe(false)
    })

    it("tells the developer once which code it is", () => {
      show({ id: "typo-1" })
      show({ id: "typo-1" })
      show()

      expect(warn).toHaveBeenCalledOnce()
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('"typo-1"'))
    })

    it("says nothing in production", () => {
      vi.stubEnv("DEV", false)
      show({ id: "typo-2" })
      vi.unstubAllEnvs()

      expect(warn).not.toHaveBeenCalled()
    })
  })
})
