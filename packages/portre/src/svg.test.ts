// @vitest-environment node
import type * as Published from "portre/svg"
import { describe, expect, expectTypeOf, it } from "vitest"

import { CHARACTERS } from "@/features/portraits/constants/characters.constants"
import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"

import { isPortreCode, portreGroup, portreShoulders, portreSvg } from "./svg"

const code = encodePortrait({ ...DEFAULT_PORTRAIT, clothes: "striped", necklace: "pendant" })
const ids = (text: string) => [...text.matchAll(/ id="([^"]+)"/g)].map((match) => match[1] ?? "")
const uses = (text: string) => [...text.matchAll(/url\(#([^)]+)\)/g)].map((match) => match[1])

it("draws a bust or a full body that stands still", () => {
  const bust = portreSvg(code, { title: "Ada", size: 64 })
  expect(bust).toMatch(/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width="64" height="64"/)
  expect(bust).toContain('aria-label="Ada"')
  expect(bust).not.toContain("portrait-leg-left")

  const body = portreSvg(code, { fullBody: true, size: 100 })
  expect(body).toContain('width="60" height="100"')
  expect(body).toContain("portrait-leg-left")
  expect(body).toContain('height="600"')
  expect(bust + body).not.toContain("portrait-blink")
})

it("gives the full body as a group, with parts that CSS can move", () => {
  const group = portreGroup(code)

  expect(group).toMatch(/^<g transform="scale\(0.142857\) translate\(-200 -[\d.]+\)">.*<\/g>$/s)
  expect(group).not.toContain("<svg")
  expect(group).not.toContain('height="600"')
  for (const name of ["arm-left", "arm-right", "leg-left", "leg-right", "eyes", "head"]) {
    expect(group).toMatch(new RegExp(`class="portrait-${name}["\\s]`))
  }
})

describe("the ids", () => {
  it("are all found, and start with the prefix", () => {
    for (const text of [
      portreGroup(code, { prefix: "ada-" }),
      portreSvg(code, { prefix: "ada-" })
    ]) {
      expect(ids(text).length).toBeGreaterThan(1)
      expect(ids(text).filter((id) => !id.startsWith("ada-"))).toEqual([])
      expect(uses(text).filter((id) => !ids(text).includes(id ?? ""))).toEqual([])
    }
  })

  it("are different for every drawing without a prefix", () => {
    const other = encodePortrait(DEFAULT_PORTRAIT)
    const all = [
      portreGroup(code),
      portreGroup(other),
      portreSvg(code),
      portreSvg(code, { popOut: true }),
      portreSvg(code, { fullBody: true })
    ].flatMap(ids)
    expect(new Set(all).size).toBe(all.length)
  })
})

it("knows which codes are somebody", () => {
  expect(isPortreCode(code)).toBe(true)
  for (const nobody of ["", "nobody", `${code}-`, undefined, null, 12]) {
    expect(isPortreCode(nobody)).toBe(false)
  }
})

it("draws the brand, which is nobody's own code", () => {
  expect(portreGroup("brand", { prefix: "a" })).not.toBe(portreGroup("nobody", { prefix: "a" }))
  expect(isPortreCode("brand")).toBe(false)
})

it("draws a ghost for nobody", () => {
  expect(portreGroup("nobody")).not.toContain("portrait-leg-left")
  expect(portreGroup("nobody")).toMatch(/^<g/)
  expect(portreGroup("", { prefix: "a" })).toBe(portreGroup("nobody", { prefix: "a" }))
  expect(portreSvg("", { prefix: "a" })).toBe(portreSvg("nobody", { prefix: "a" }))
})

it("knows how high the shoulders are", () => {
  const [short, medium, tall] = (["short", "medium", "tall"] as const).map((height) =>
    portreShoulders(encodePortrait({ ...DEFAULT_PORTRAIT, height }))
  )

  expect(short).toBeCloseTo(32.7, 1)
  expect(medium).toBeCloseTo(39.4, 1)
  expect(tall).toBeCloseTo(46, 1)
  expect(portreShoulders("nobody")).toBe(medium)
})

it("publishes the functions that it has", () => {
  expectTypeOf<Parameters<typeof Published.portreSvg>>().branded.toEqualTypeOf<
    Parameters<typeof portreSvg>
  >()
  expectTypeOf<typeof Published.portreShoulders>().toEqualTypeOf<typeof portreShoulders>()
  expectTypeOf<Parameters<typeof Published.portreGroup>>().branded.toEqualTypeOf<
    Parameters<typeof portreGroup>
  >()
})

it("draws a ready-made portrait by its name", () => {
  expect(isPortreCode("bob-marley")).toBe(true)
  expect(isPortreCode("bob-marlee")).toBe(false)
  const named = portreSvg("bob-marley", { prefix: "x-" })
  expect(named).toBe(portreSvg(CHARACTERS["bob-marley"], { prefix: "x-", title: "Bob Marley" }))
})

it("names a ready-made portrait in full, unless it has a title", () => {
  expect(portreSvg("einstein")).toContain('aria-label="Albert Einstein"')
  expect(portreSvg("einstein", { title: "Ada" })).toContain('aria-label="Ada"')
  expect(portreSvg("einstein", { title: "" })).not.toContain("aria-label")
  expect(portreSvg(code)).not.toContain("aria-label")
  expect(portreSvg("brand")).toContain('aria-label="portre.io"')
})

it("gives every ready-made portrait as a valid file", () => {
  for (const id of Object.keys(CHARACTERS))
    for (const fullBody of [false, true]) {
      const svg = portreSvg(id, { fullBody })
      // Preact writes an empty attribute without its value, which no image viewer accepts.
      expect(svg, id).not.toContain('=""')
    }
})

it("says where the drawing is from, once and only in a file of its own", () => {
  expect(portreSvg(code).split("<!-- Made with portre.io -->")).toHaveLength(2)
  expect(portreGroup(code)).not.toContain("portre.io")
})

it("writes only a number as the size", () => {
  const withSize = (size: unknown) => portreSvg("brand", { size: size as number })
  expect(withSize('1" onload="alert(1)')).toBe(portreSvg("brand"))
  expect(withSize("64")).toBe(portreSvg("brand", { size: 64 }))
})
