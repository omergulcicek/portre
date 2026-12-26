import { useState } from "react"

import { act, renderHook } from "@testing-library/react"
import { expect, it } from "vitest"

import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import { useUndo } from "@/features/portraits/hooks/use-undo"

const DEFAULT = encodePortrait(DEFAULT_PORTRAIT)

function setup() {
  const { result } = renderHook(() => {
    const [code, setCode] = useState<string>()
    return { code, setCode, undo: useUndo(code, setCode) }
  })
  return {
    result,
    show: (code: string) => act(() => result.current.setCode(code)),
    undo: () => act(() => result.current.undo?.())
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
