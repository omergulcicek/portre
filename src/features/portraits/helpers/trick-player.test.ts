import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { createTrickPlayer } from "@/features/portraits/helpers/trick-player"
import type { Trick } from "@/features/portraits/types/trick.types"

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

it("leaves nothing behind on a part that has lost its class name", () => {
  const frame = document.createElement("div")
  frame.innerHTML = `<svg><g class="portrait-scene"><g class="portrait-character"></g></g></svg>`
  const scene = frame.querySelector<SVGGElement>(".portrait-scene")
  const zoomedOut = {
    duration: 1000,
    beats: () => [],
    frame: () => ({ zoom: 0.9 })
  } as unknown as Trick
  const player = createTrickPlayer({ frame, portrait: () => DEFAULT_PORTRAIT, onShow: vi.fn() })

  player.play(zoomedOut)
  vi.advanceTimersByTime(100)
  expect(scene?.getAttribute("style")).toContain("0.9")

  // What React does when the full body turns back into a bust.
  scene?.removeAttribute("class")
  player.stop()
  expect(scene?.getAttribute("style") ?? "").toBe("")
})
