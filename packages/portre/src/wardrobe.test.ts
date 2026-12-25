import { act } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import type { Wardrobe } from "@/features/portraits/types/wardrobe.types"

import { cdnUrl } from "./cdn-url"

let arrive: (file: Wardrobe) => void
let fail: (error: Error) => void
const fetchWardrobe = vi.fn(
  () =>
    new Promise<Wardrobe>((resolve, reject) => {
      arrive = resolve
      fail = reject
    })
)

/** A browser, where the ready-made portraits are not loaded yet. */
beforeEach(async () => {
  vi.resetModules()
  fetchWardrobe.mockClear()
  vi.doMock("@/features/portraits/helpers/wardrobe-source", () => ({
    PACKED: undefined,
    fetchWardrobe
  }))
})
afterEach(() => {
  document.body.replaceChildren()
  vi.doUnmock("@/features/portraits/helpers/wardrobe-source")
})

/** The tag is defined once per page, so every test gets one with another name. */
async function add(code: string) {
  const define = customElements.define.bind(customElements)
  const name = `portre-${Math.random().toString(36).slice(2)}`
  vi.spyOn(customElements, "get").mockReturnValue(undefined)
  vi.spyOn(customElements, "define").mockImplementation((_, tag) => define(name, tag))
  await import("./element")
  vi.restoreAllMocks()
  const avatar = document.createElement(name)
  avatar.setAttribute("code", code)
  act(() => document.body.append(avatar))
  return avatar
}

const drawing = (avatar: HTMLElement) => avatar.shadowRoot?.querySelector("svg")

it("loads nothing for a portrait of your own", async () => {
  const avatar = await add("a0181110003422003500")

  expect(drawing(avatar)).toBeTruthy()
  expect(fetchWardrobe).not.toHaveBeenCalled()
})

it("loads the file for a name, and shows no ghost until it is there", async () => {
  const { WARDROBE } = await import("@/features/portraits/constants/wardrobe.constants")
  const avatar = await add("gandalf")
  expect(fetchWardrobe).toHaveBeenCalledOnce()
  expect(drawing(avatar)).toBeFalsy()

  await act(async () => arrive(WARDROBE))
  expect(drawing(avatar)?.outerHTML).toContain("#989dab")
})

it("shows a ghost when the file can not be loaded", async () => {
  const report = vi.spyOn(console, "error").mockImplementation(() => {})
  const avatar = await add("gandalf")
  report.mockImplementation(() => {})
  vi.spyOn(console, "error").mockImplementation(() => {})

  await act(async () => fail(new Error("offline")))
  expect(avatar.shadowRoot?.querySelector(".portrait-float")).toBeTruthy()
})

it("always has them for the functions that answer at once", async () => {
  const { isPortreCode, portreSvg } = await import("./svg")

  expect(isPortreCode("gandalf")).toBe(true)
  expect(portreSvg("gandalf")).toContain("#989dab")
  expect(fetchWardrobe).not.toHaveBeenCalled()
})

it("finds the files behind the one that a CDN serves", () => {
  const cdn = "https://cdn.jsdelivr.net/npm/portre"
  const file = expect.stringMatching(/\/npm\/portre@\d+\.\d+\.\d+\/dist\/cdn\/index\.js$/)

  expect(cdnUrl(cdn)).toEqual(file)
  expect(cdnUrl(`${cdn}@1`)).toEqual(file)
  expect(cdnUrl(`${cdn}@1.0.0/dist/cdn.js`)).toBe(`${cdn}@1.0.0/dist/cdn/index.js`)
})
