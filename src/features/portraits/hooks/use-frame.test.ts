import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { FRAME_TIME } from "@/features/portraits/constants/frames.constants"
import { bodyFit } from "@/features/portraits/helpers/body-fit"
import { pickFrame } from "@/features/portraits/helpers/pick-frame"
import { DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { useFrame } from "@/features/portraits/hooks/use-frame"

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

const BUST = pickFrame("open", false, "medium")
const BODY = pickFrame("open", true, "medium")
const svg = { current: document.createElementNS("http://www.w3.org/2000/svg", "svg") }

const glide = () =>
  renderHook(({ target }) => useFrame(svg, target, bodyFit(DEFAULT_PORTRAIT), true), {
    initialProps: { target: BUST }
  })

it("is on the way until the new frame is there", () => {
  const { result, rerender } = glide()
  rerender({ target: BODY })
  expect(result.current).toBe("body")
  act(() => vi.advanceTimersByTime(FRAME_TIME + 100))
  expect(result.current).toBeUndefined()
})

it("does not stay on the way when the change is taken back before the first step", () => {
  const { result, rerender } = glide()
  rerender({ target: BODY })
  rerender({ target: BUST })
  act(() => vi.advanceTimersByTime(FRAME_TIME + 100))
  expect(result.current).toBeUndefined()
})
