// @vitest-environment node
import { createElement, Fragment } from "react"

import { renderToString as renderReact } from "react-dom/server.node"
import { describe, expect, it } from "vitest"
import { createSSRApp, h } from "vue"
import { renderToString as renderVue } from "vue/server-renderer"

import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import type { PortreProps } from "@/features/portraits/types/portre.types"

import { Portre as ReactPortre } from "./react"
import { Portre as VuePortre } from "./vue"

const id = encodePortrait(DEFAULT_PORTRAIT)

const FRAMEWORKS = {
  React: async (...all: PortreProps[]) =>
    renderReact(
      createElement(Fragment, null, ...all.map((props) => createElement(ReactPortre, props)))
    ),
  Vue: async (...all: PortreProps[]) =>
    renderVue(createSSRApp({ render: () => all.map((props) => h(VuePortre, props)) }))
}

const ids = (html: string) => [...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1])
const uses = (html: string) => [...html.matchAll(/url\(#([^)]+)\)/g)].map((match) => match[1])

describe.each(Object.entries(FRAMEWORKS))("Portre for %s on a server", (_, render) => {
  it("sends a drawing with the size and the name of the live one", async () => {
    const html = await render({ id, title: 'Ada "A"', size: 64 })

    expect(html).toMatch(/^(<!--\[-->)?<portre-avatar /)
    expect(html).toMatch(/width:\s*64px/)
    expect(html).toContain('<svg width="64" height="64"')
    expect(html).toContain('role="img" aria-label="Ada &quot;A&quot;"')
  })

  it("sends the usual size for one that is no size, as the live one draws it", async () => {
    for (const size of [0, -50, Number.NaN, Infinity]) {
      const html = await render({ id, size })

      expect(html).toMatch(/width:\s*160px/)
      expect(html).toMatch(/height:\s*160px/)
      expect(html).toContain('<svg width="160" height="160"')
    }
  })

  it("sends a decorative drawing without a name", async () => {
    const html = await render({ id })

    expect(html).toContain('aria-hidden="true"')
    expect(html).not.toContain("aria-label")
  })

  it("sends a ghost for a code that nobody has", async () => {
    const [ghost, other, portrait] = await Promise.all(
      ["nobody", "nobody else", id].map((code) => render({ id: code }))
    )
    const drawing = (html = "") => html.replace(/^.*?<svg/, "").replace(/p[\w-]*nobody(else)?/g, "")

    expect(drawing(ghost)).toBe(drawing(other))
    expect(drawing(ghost)).not.toBe(drawing(portrait))
  })

  it("sends the face of a random text, and leaves the one that always changes to the browser", async () => {
    expect(await render({ random: "1" })).toContain("<svg")
    expect(await render({ random: "1" })).toBe(await render({ random: 1 }))
    expect(await render({ random: true })).not.toContain("<svg")
  })

  it("gives every avatar its own ids", async () => {
    const html = await render({ id }, { id })

    expect(ids(html).length).toBeGreaterThan(4)
    expect(new Set(ids(html)).size).toBe(ids(html).length)
    expect(uses(html).filter((name) => !ids(html).includes(name))).toEqual([])
  })
})
