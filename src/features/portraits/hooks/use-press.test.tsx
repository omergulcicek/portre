import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { usePress } from "@/features/portraits/hooks/use-press"

beforeEach(() => void vi.useFakeTimers())
afterEach(() => void vi.useRealTimers())

function setup() {
  const calls: string[] = []
  const log = (name: string) => () => void calls.push(name)

  function Button() {
    const press = usePress({
      onClick: log("click"),
      onHold: log("hold"),
      onRelease: log("release"),
      onCancel: log("cancel")
    })
    return <button type="button" {...press} />
  }

  render(<Button />)
  const button = screen.getByRole("button")
  button.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100)
  const wait = (time: number) => act(() => void vi.advanceTimersByTime(time))
  const down = () => fireEvent.pointerDown(button, { isPrimary: true, button: 0 })
  return { button, calls, wait, down }
}

it("is a click when it is short", () => {
  const { button, calls, wait, down } = setup()

  down()
  wait(200)
  fireEvent.pointerUp(button)
  fireEvent.click(button)
  wait(1000)

  expect(calls).toEqual(["click"])
})

it("is no click after a hold, but the next one counts again", () => {
  const { button, calls, wait, down } = setup()

  down()
  wait(500)
  fireEvent.pointerUp(button)
  fireEvent.click(button)
  expect(calls).toEqual(["hold", "release"])

  down()
  fireEvent.pointerUp(button)
  fireEvent.click(button)
  expect(calls).toEqual(["hold", "release", "click"])
})

it("does the same with the space bar, however often the key repeats", () => {
  const { button, calls, wait } = setup()

  fireEvent.keyDown(button, { key: " " })
  wait(300)
  fireEvent.keyDown(button, { key: " ", repeat: true })
  wait(200)
  fireEvent.keyUp(button, { key: " " })
  fireEvent.click(button)

  expect(calls).toEqual(["hold", "release"])
})

it.each(["pointerLeave", "pointerCancel", "blur"] as const)("lets go on %s", (event) => {
  const { button, calls, wait, down } = setup()

  down()
  wait(500)
  fireEvent[event](button)
  fireEvent.pointerUp(button)

  expect(calls).toEqual(["hold", "cancel"])
})

it("lets go when a finger slides off, which fires no leave event", () => {
  const { button, calls, wait, down } = setup()

  down()
  wait(500)
  fireEvent.pointerMove(button, { clientX: 50, clientY: 50 })
  expect(calls).toEqual(["hold"])
  fireEvent.pointerMove(button, { clientX: 150, clientY: 50 })
  expect(calls).toEqual(["hold", "cancel"])
})

it("never holds when the page starts to scroll first", () => {
  const { button, calls, wait, down } = setup()

  down()
  wait(100)
  fireEvent.pointerCancel(button)
  wait(1000)

  expect(calls).toEqual([])
})

it("keeps the long-press menu away only during a press", () => {
  const { button, down } = setup()

  expect(fireEvent.contextMenu(button)).toBe(true)
  down()
  expect(fireEvent.contextMenu(button)).toBe(false)
})
