import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { useReactions } from "@/features/portraits/hooks/use-reactions"
import type { Portrait } from "@/features/portraits/types/portrait.types"

beforeEach(() => void vi.useFakeTimers())
afterEach(() => void vi.useRealTimers())

/** `null` is the ghost. */
function setup(look: Partial<Portrait> | null = {}) {
  const portrait: Portrait | null = look && { ...DEFAULT_PORTRAIT, headphones: "none", ...look }
  const onAnswer = vi.fn<(answer: string) => void>()
  const frame = { current: document.createElement("div") }
  const { result, unmount, rerender } = renderHook(
    (props) => useReactions({ frame, onAnswer, ...props }),
    {
      initialProps: { portrait, copies: 0 }
    }
  )

  const wait = (time: number) => act(() => void vi.advanceTimersByTime(time))
  const click = (times = 1, every = 0) => {
    for (let count = 0; count < times; count++) {
      act(() => result.current.click())
      wait(every)
    }
  }
  const answers = () => onAnswer.mock.calls.map(([answer]) => answer)

  const wear = (next: Partial<Portrait>, copies = 0) =>
    rerender({ portrait: portrait && { ...portrait, ...next }, copies })

  return { face: () => result.current.expression, result, unmount, wait, click, answers, wear }
}

it("winks at a single click and calms down", () => {
  const { face, wait, click, answers } = setup()

  click()
  expect(face()).toBe("wink")

  wait(900)
  expect(face()).toBe("calm")
  wait(3000)
  expect(answers()).toEqual(["wink"])
})

it("winks once at a double click", () => {
  const { wait, click, answers } = setup()

  click(2, 150)
  wait(3000)

  expect(answers()).toEqual(["wink"])
})

it("laughs after a few clicks, once the wink is over", () => {
  const { face, wait, click, answers } = setup()

  click(3, 200)
  expect(face()).toBe("wink")

  wait(300)
  expect(face()).toBe("happy")
  wait(5000)
  expect(answers()).toEqual(["wink", "happy"])
})

it("never cuts an answer short, however fast the clicks come", () => {
  const { face, click, answers } = setup()

  click(17, 50)
  expect(face()).toBe("wink")
  expect(answers()).toEqual(["wink"])
})

it("is surprised by a hurry, and gets dizzy when it goes on", () => {
  const { face, wait, click, answers } = setup()

  click(40, 150)
  expect(answers().slice(0, 4)).toEqual(["wink", "happy", "surprised", "dizzy"])
  expect(face()).toBe("dizzy")

  wait(3000)
  expect(face()).toBe("calm")
})

it("only laughs at many slow clicks", () => {
  const { click, answers } = setup()

  click(30, 500)

  expect(new Set(answers())).toEqual(new Set(["wink", "happy"]))
})

it("starts over after a quiet moment", () => {
  const { face, wait, click } = setup()

  click(40, 150)
  wait(5000)
  click()

  expect(face()).toBe("wink")
})

it("winks at every click that finds the face calm", () => {
  const { click, answers } = setup()

  click(5, 1500)

  expect(answers()).toEqual(["wink", "wink", "wink", "wink", "wink"])
})

it("smiles on hover, and a click goes first", () => {
  const { face, result, wait, click } = setup()

  act(() => result.current.setHovered(true))
  expect(face()).toBe("smile")

  click()
  expect(face()).toBe("wink")
  wait(900)
  expect(face()).toBe("smile")
})

it("smiles and thinks in turns when left alone", () => {
  const { face, wait } = setup()

  wait(7000)
  expect(face()).toBe("smile")
  wait(1300)
  expect(face()).toBe("calm")
  wait(5700)
  expect(face()).toBe("thoughtful")
})

it("stays awake at night", () => {
  vi.setSystemTime(new Date(2026, 0, 1, 23, 30))
  const { face, wait } = setup()

  wait(8500)
  expect(face()).toBe("calm")
  wait(5600)
  expect(face()).toBe("thoughtful")
})

it("looks at a new choice for a moment, and goes on to the last of many", () => {
  const { face, result, wait, wear } = setup()

  wear({ hair: "long" })
  expect(result.current).toMatchObject({ expression: "smile", look: "up" })
  wait(300)
  wear({ hair: "long", glasses: "round" })
  expect(result.current).toMatchObject({ expression: "curious", look: "inward" })
  wait(700)
  expect(face()).toBe("curious")
  wait(200)
  expect(face()).toBe("calm")
  expect(result.current.look).toBeUndefined()
})

it("blows a bubble while it is held, and pops it at the size it has", () => {
  const { face, result, wait, answers } = setup()

  act(() => result.current.hold())
  expect(face()).toBe("puffed")
  expect(result.current.effect).toEqual({ name: "bubble" })
  wait(1350)
  expect(result.current.effect).toEqual({ name: "bubble" })
  act(() => result.current.release())
  expect(face()).toBe("startled")
  expect(result.current.effect).toEqual({ name: "pop", size: 0.75 })
  wait(450)
  expect(face()).toBe("blinking")
  wait(400)
  expect(face()).toBe("smile")
  wait(900)
  expect(face()).toBe("calm")
  expect(result.current.effect).toBeUndefined()
  expect(answers()).toEqual([])
})

it("pops on its own in the end, and letting go afterwards does nothing", () => {
  const { face, result, wait } = setup()

  act(() => result.current.hold())
  wait(2700)
  expect(face()).toBe("startled")
  expect(result.current.effect).toEqual({ name: "pop", size: 1 })
  wait(450)
  act(() => result.current.release())
  expect(face()).toBe("blinking")
  wait(5000)
  expect(face()).toBe("calm")
  expect(result.current.effect).toBeUndefined()
})

it("takes a tiny bubble back instead of popping it", () => {
  const { face, result, wait } = setup()

  act(() => result.current.hold())
  wait(100)
  act(() => result.current.release())
  expect(face()).toBe("calm")
  expect(result.current.effect?.name).toBe("bubbleShrink")
})

it("takes the bubble back quietly when the pointer leaves, and leaves nothing behind", () => {
  const { face, result, wait } = setup()

  act(() => result.current.hold())
  wait(1350)
  act(() => result.current.letGo())
  expect(face()).toBe("calm")
  expect(result.current.effect).toEqual({ name: "bubbleShrink", size: 0.75 })
  wait(1000)
  expect(result.current.effect).toBeUndefined()
})

it("cheers once for a copy, and a click goes first", () => {
  const { face, result, wait, click, answers, wear } = setup()

  wear({}, 1)
  expect(face()).toBe("happy")
  expect(result.current.effect).toEqual({ name: "confetti" })
  wear({}, 2)
  expect(answers()).toEqual(["cheer"])

  click()
  expect(face()).toBe("wink")
  wear({}, 3)
  expect(answers()).toEqual(["cheer", "wink"])
  wait(3000)
  expect(face()).toBe("calm")
})

it("shows no confetti and no bubble with reduced motion, but the face still changes", () => {
  const matchMedia = vi.spyOn(window, "matchMedia")
  matchMedia.mockReturnValue({ ...window.matchMedia(""), matches: true })
  const { face, result, wear } = setup()

  wear({}, 1)
  expect(face()).toBe("happy")
  expect(result.current.effect).toBeUndefined()

  act(() => result.current.hold())
  expect(face()).toBe("puffed")
  expect(result.current.effect).toBeUndefined()
  matchMedia.mockRestore()
})

it("moves to the music until somebody comes near", () => {
  const { face, result, wait } = setup({ headphones: "overEar" })

  wait(3500)
  expect(face()).toBe("groove")
  wait(2700)
  expect(face()).toBe("blissful")
  act(() => result.current.setHovered(true))
  expect(face()).toBe("smile")
  act(() => result.current.setHovered(false))
  expect(face()).toBe("calm")
})

it("hears no music from earbuds that a headscarf covers", () => {
  const { face, wait } = setup({ headphones: "earbuds", headwear: "headscarf" })

  wait(4000)
  expect(face()).toBe("calm")
})

it("runs no timer while the tab is hidden", () => {
  const { face, wait } = setup({ headphones: "earbuds" })
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true)

  act(() => void document.dispatchEvent(new Event("visibilitychange")))
  expect(vi.getTimerCount()).toBe(0)

  hidden.mockRestore()
  act(() => void document.dispatchEvent(new Event("visibilitychange")))
  wait(3500)
  expect(face()).toBe("groove")
})

it("leaves no timer behind", () => {
  const { unmount, click } = setup()

  click(3)
  unmount()

  expect(vi.getTimerCount()).toBe(0)
})

it("has no moments on its own while it is off the screen", () => {
  let report: (isIntersecting: boolean) => void = () => {}
  const Observer = window.IntersectionObserver
  vi.stubGlobal(
    "IntersectionObserver",
    class extends Observer {
      constructor(callback: IntersectionObserverCallback) {
        super(callback)
        report = (isIntersecting) =>
          act(() => callback([{ isIntersecting } as IntersectionObserverEntry], this))
      }
    }
  )
  const { face, wait } = setup()

  report(false)
  wait(60_000)
  expect(vi.getTimerCount()).toBe(0)
  expect(face()).toBe("calm")

  report(true)
  wait(7000)
  expect(face()).toBe("smile")
  vi.unstubAllGlobals()
})

it.each([
  ["reactions", "smile"],
  ["animated", "calm"]
])("answers nothing with %s turned off", (option, aloneFace) => {
  const frame = { current: document.createElement("div") }
  const { result } = renderHook(() =>
    useReactions({
      frame,
      portrait: { ...DEFAULT_PORTRAIT, headphones: "none" },
      copies: 0,
      onAnswer: () => {},
      [option]: false
    })
  )

  act(() => result.current.click())
  expect(result.current.expression).toBe("calm")
  act(() => result.current.hold())
  expect(result.current.expression).toBe("calm")
  expect(result.current.effect).toBeUndefined()

  // The small moments are not answers, so only `animated` stops them.
  act(() => void vi.advanceTimersByTime(7000))
  expect(result.current.expression).toBe(aloneFace)
})

it("always startles the ghost with a click, and holding it does nothing", () => {
  const { face, result, wait, click, answers } = setup(null)

  click()
  expect(face()).toBe("surprised")
  wait(5000)
  click(3, 200)
  wait(5000)
  expect(new Set(answers())).toEqual(new Set(["surprised"]))

  act(() => result.current.hold())
  expect(face()).toBe("calm")
  expect(result.current.effect).toBeUndefined()

  act(() => result.current.setHovered(true))
  expect(face()).toBe("smile")
})
