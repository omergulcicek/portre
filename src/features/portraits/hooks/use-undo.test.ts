import { useState } from "react"

import { act, renderHook } from "@testing-library/react"
import { expect, it } from "vitest"

import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import { useUndo } from "@/features/portraits/hooks/use-undo"

const DEFAULT = encodePortrait(DEFAULT_PORTRAIT)

function setup() {
  const { result } = renderHook(() => {
    const [code, setCode] = useState<string>()
    return { code, setCode, ...useUndo(code, setCode) }
  })
  return {
    result,
    show: (code: string) => act(() => result.current.setCode(code)),
    undo: () => act(() => result.current.undo?.()),
    redo: () => act(() => result.current.redo?.())
  }
}

it("goes back one portrait at a time, to the one the page opened with", () => {
  const { result, show, undo } = setup()
  expect(result.current.undo).toBeUndefined()

  show("one")
  show("two")
  undo()
  expect(result.current.code).toBe("one")
  undo()
  expect(result.current.code).toBe(DEFAULT)
  expect(result.current.undo).toBeUndefined()
})

it("forgets the way it came back from", () => {
  const { result, show, undo } = setup()

  show("one")
  show("two")
  undo()
  show("three")
  undo()
  expect(result.current.code).toBe("one")
})

it("goes forward again through what was taken back", () => {
  const { result, show, undo, redo } = setup()
  expect(result.current.redo).toBeUndefined()

  show("one")
  show("two")
  undo()
  undo()
  redo()
  expect(result.current.code).toBe("one")
  redo()
  expect(result.current.code).toBe("two")
  expect(result.current.redo).toBeUndefined()

  undo()
  expect(result.current.code).toBe("one")
})

it("has no way forward after a new portrait", () => {
  const { result, show, undo, redo } = setup()

  show("one")
  show("two")
  undo()
  show("three")
  expect(result.current.redo).toBeUndefined()
  redo()
  expect(result.current.code).toBe("three")
})
