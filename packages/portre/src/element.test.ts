import { readFileSync } from "node:fs"

import { act, fireEvent } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"
import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import { optionTexts, portreCode } from "@/features/portraits/helpers/portre-code"
import { seededId } from "@/features/portraits/helpers/seeded-id"

import { readAttributes, SWITCHES, writeAttributes } from "./attributes"

import "./element"

const code = encodePortrait(DEFAULT_PORTRAIT)

function add(attributes: Record<string, string> = {}) {
  const avatar = document.createElement("portre-avatar")
  for (const [name, value] of Object.entries({ code, ...attributes })) {
    avatar.setAttribute(name, value)
  }
  document.body.append(avatar)
  return avatar
}

const inside = (avatar: HTMLElement, selector: string) => avatar.shadowRoot?.querySelector(selector)
const html = (avatar: HTMLElement) => avatar.shadowRoot?.innerHTML

afterEach(() => document.body.replaceChildren())

describe("<portre-avatar>", () => {
  it("draws the portrait as a button with a name", () => {
    const avatar = add({ label: "Ada", size: "64" })

    expect(inside(avatar, "span")).toHaveStyle({ width: "64px", height: "64px" })
    expect(inside(avatar, "button")).toHaveAccessibleName("Ada")
    expect(inside(avatar, "svg")).toHaveAttribute("aria-hidden", "true")
  })

  it("is decorative without a name, and still reacts to the pointer", () => {
    const avatar = add()

    expect(inside(avatar, "button")).toBeNull()
    expect(inside(avatar, "svg")).toHaveAttribute("aria-hidden", "true")
    expect(inside(avatar, "span > span")).toHaveAttribute("aria-hidden", "true")
  })

  it("draws again when an attribute changes", () => {
    const avatar = add({ label: "Ada" })
    expect(inside(avatar, ".portrait-float")).toBeNull()

    act(() => avatar.setAttribute("code", "nobody"))
    expect(inside(avatar, ".portrait-float")).not.toBeNull()
    act(() => avatar.setAttribute("reactions", "false"))
    expect(inside(avatar, "button")).toBeNull()
    expect(inside(avatar, "svg")).toHaveAttribute("aria-label", "Ada")
  })

  it("shows a ghost for a code that nobody has", () => {
    expect(inside(add({ code: "nobody" }), ".portrait-float")).not.toBeNull()
    expect(inside(add(), ".portrait-float")).toBeNull()
  })

  it("is somebody else every time with random, and stays that way on the page", () => {
    const faces = Array.from({ length: 6 }, () => add({ code: "", random: "" }))
    expect(new Set(faces.map((face) => inside(face, "svg")?.innerHTML)).size).toBeGreaterThan(1)

    const [first] = faces
    const colors = () =>
      [...(first?.shadowRoot?.querySelectorAll("path") ?? [])].map((path) => path.outerHTML).join()
    const before = colors()
    act(() => first?.setAttribute("size", "64"))
    expect(colors()).toBe(before)
  })

  it("shares one stylesheet", () => {
    const [first, second] = [add(), add()].map(({ shadowRoot }) => shadowRoot?.adoptedStyleSheets)

    expect(first).toHaveLength(1)
    expect(first?.[0]).toBe(second?.[0])
  })

  it("can be loaded twice", async () => {
    vi.resetModules()

    await expect(import("./element")).resolves.toBeDefined()
  })

  describe("when it leaves the page", () => {
    beforeEach(() => {
      vi.useFakeTimers()
      return () => vi.useRealTimers()
    })

    it("leaves no timer and no listener, and starts again when it is moved", async () => {
      const added = vi.spyOn(window, "addEventListener")
      const removed = vi.spyOn(window, "removeEventListener")
      // jsdom has no animations.
      const jump = vi.fn()
      Element.prototype.animate = jump
      const avatar = add({ label: "Ada" })
      await act(() => vi.advanceTimersByTimeAsync(100))
      const button = inside(avatar, "button")
      if (button) fireEvent.click(button)
      await act(() => vi.advanceTimersByTimeAsync(20))
      expect(jump).toHaveBeenCalled()
      expect(vi.getTimerCount()).toBeGreaterThan(0)

      avatar.remove()
      expect(html(avatar)).toBe("")
      await vi.advanceTimersByTimeAsync(50)
      expect(vi.getTimerCount()).toBe(0)
      const names = (spy: typeof added | typeof removed) => spy.mock.calls.map(([name]) => name)
      expect(names(removed)).toEqual(names(added))

      document.body.append(avatar)
      expect(inside(avatar, "button")).toHaveAccessibleName("Ada")
    })
  })
})

describe("the attributes", () => {
  const read = (attributes: Record<string, string>) => {
    const element = document.createElement("div")
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value)
    return readAttributes(element, () => "anybody")
  }

  it("leave the defaults of the site", () => {
    expect(read({ code })).toEqual({ ...DEFAULT_OPTIONS, id: code, title: undefined })
  })

  it("find the code for random, unless there is one", () => {
    expect(read({ random: "1" }).id).toBe(seededId("1"))
    expect(read({ random: "1", code }).id).toBe(code)
    expect(read({ random: "1", code: "" }).id).toBe(seededId("1"))
    expect(read({ random: "false" }).id).toBe("")
    expect(["", "true"].map((random) => read({ random }).id)).toEqual(["anybody", "anybody"])
  })

  it("turn things off with false, and on with anything else", () => {
    const names = Object.values(SWITCHES)
    const all = (value: string) => read(Object.fromEntries(names.map((name) => [name, value])))
    const options = { popOut: false, followPointer: false, blink: false, reactions: false }

    expect(all("false")).toMatchObject({ ...options, animated: false })
    expect(all("")).toMatchObject({ popOut: true, followPointer: true, animated: true })
  })

  it("keep the usual size for one that is no size", () => {
    expect(["64", "64px", "0", "-1", "big", "Infinity"].map((size) => read({ size }).size)).toEqual(
      [64, 64, 160, 160, 160, 160]
    )
  })

  it("come back as the props they were written from", () => {
    const props = {
      ...DEFAULT_OPTIONS,
      id: code,
      title: "Ada",
      size: 48,
      popOut: true,
      blink: false
    }
    const written = Object.entries(writeAttributes(props)).flatMap(([name, value]) =>
      value === undefined ? [] : [[name, value]]
    )

    expect(read(Object.fromEntries(written))).toEqual(props)
  })

  it("mean what the code on the site says", () => {
    const off = { followPointer: false, blink: false, reactions: false }
    for (const change of [{ popOut: true, size: 64, ...off }, { animated: false }]) {
      const options = { ...DEFAULT_OPTIONS, ...change }
      const box = document.createElement("div")
      box.innerHTML = portreCode(code, optionTexts(options, "html"), "html")
      const avatar = box.querySelector("portre-avatar")

      expect(avatar && readAttributes(avatar, () => "")).toMatchObject({ id: code, ...options })
    }
  })
})

it("has a style for every class of the drawing", () => {
  const css = readFileSync(`${import.meta.dirname}/portre.css`, "utf8")
  const avatar = add({ label: "Ada" })
  const classes = [...(avatar.shadowRoot?.querySelectorAll("span, button, svg") ?? [])].flatMap(
    (element) => [...element.classList]
  )

  expect(classes.length).toBeGreaterThan(10)
  expect(classes.filter((name) => !css.includes(`.${CSS.escape(name)}`))).toEqual([])
})
