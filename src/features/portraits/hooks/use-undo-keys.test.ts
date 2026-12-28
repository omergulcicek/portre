import { fireEvent, renderHook } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"

import { useUndoKeys } from "@/features/portraits/hooks/use-undo-keys"

function setup(steps: { undo?: boolean; redo?: boolean } = { undo: true, redo: true }) {
  const undo = vi.fn<() => void>()
  const redo = vi.fn<() => void>()
  renderHook(() =>
    useUndoKeys({ undo: steps.undo ? undo : undefined, redo: steps.redo ? redo : undefined })
  )
  return { undo, redo }
}

/** False when the page took the keys for itself. */
const press = (init: KeyboardEventInit, target: Element = document.body) =>
  fireEvent.keyDown(target, init)

afterEach(() => document.body.replaceChildren())

it.each([
  ["Cmd+Z", { key: "z", metaKey: true }],
  ["Ctrl+Z", { key: "z", ctrlKey: true }],
  ["Ctrl+Z with caps lock", { key: "Z", ctrlKey: true }]
])("goes back with %s", (_, keys) => {
  const { undo, redo } = setup()

  expect(press(keys)).toBe(false)
  expect(undo).toHaveBeenCalledOnce()
  expect(redo).not.toHaveBeenCalled()
})

it.each([
  ["Shift+Cmd+Z", { key: "z", metaKey: true, shiftKey: true }],
  ["Shift+Ctrl+Z", { key: "Z", ctrlKey: true, shiftKey: true }],
  ["Ctrl+Y", { key: "y", ctrlKey: true }]
])("goes forward again with %s", (_, keys) => {
  const { undo, redo } = setup()

  expect(press(keys)).toBe(false)
  expect(redo).toHaveBeenCalledOnce()
  expect(undo).not.toHaveBeenCalled()
})

it.each([
  ["a plain Z", { key: "z" }],
  ["Alt with it", { key: "z", ctrlKey: true, altKey: true }],
  ["another letter", { key: "x", ctrlKey: true }],
  ["Cmd+Y, the history of a browser", { key: "y", metaKey: true }]
])("does nothing for %s", (_, keys) => {
  const { undo, redo } = setup()

  expect(press(keys)).toBe(true)
  expect(undo).not.toHaveBeenCalled()
  expect(redo).not.toHaveBeenCalled()
})

it("leaves the keys to the browser while there is no step to take", () => {
  setup({})

  expect(press({ key: "z", ctrlKey: true })).toBe(true)
  expect(press({ key: "z", ctrlKey: true, shiftKey: true })).toBe(true)
})

it("leaves the keys to a text that is being written", () => {
  const { undo } = setup()
  const text = document.body.appendChild(document.createElement("textarea"))
  const option = document.body.appendChild(document.createElement("input"))
  option.type = "radio"

  expect(press({ key: "z", ctrlKey: true }, text)).toBe(true)
  expect(undo).not.toHaveBeenCalled()

  press({ key: "z", ctrlKey: true }, option)
  expect(undo).toHaveBeenCalledOnce()
})

it("stops listening when the studio is gone", () => {
  const undo = vi.fn<() => void>()
  const { unmount } = renderHook(() => useUndoKeys({ undo, redo: undefined }))

  unmount()
  press({ key: "z", ctrlKey: true })
  expect(undo).not.toHaveBeenCalled()
})
