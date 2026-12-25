import { createElement } from "react"

import { render } from "@testing-library/react"
import type { PortreProps as PublishedProps } from "portre/react"
import { afterEach, describe, expect, expectTypeOf, it } from "vitest"
import { createApp, h, nextTick, reactive } from "vue"

import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import type { PortreProps } from "@/features/portraits/types/portre.types"

import { Portre as ReactPortre } from "./react"
import { Portre as VuePortre } from "./vue"

const id = encodePortrait(DEFAULT_PORTRAIT)

/** Shows it, and returns a way to show it with other props. */
const FRAMEWORKS = {
  React(props: PortreProps) {
    const { container, rerender, unmount } = render(createElement(ReactPortre, props))
    return {
      container,
      update: async (next: PortreProps) => rerender(createElement(ReactPortre, next)),
      unmount
    }
  },
  Vue(props: PortreProps) {
    const container = document.body.appendChild(document.createElement("div"))
    const state = reactive({ props })
    const app = createApp({ render: () => h(VuePortre, state.props) })
    app.mount(container)
    const update = async (next: PortreProps) => {
      state.props = next
      await nextTick()
    }
    return { container, update, unmount: () => app.unmount() }
  }
}

afterEach(() => document.body.replaceChildren())

describe.each(Object.entries(FRAMEWORKS))("Portre for %s", (_, show) => {
  it("writes only what is not the default", () => {
    const { container } = show({ id, title: "Ada" })
    const avatar = container.querySelector("portre-avatar")

    expect(avatar?.getAttributeNames().sort()).toEqual(["code", "label", "size", "style"])
    expect(avatar).toHaveStyle({ width: "160px", height: "160px" })
    expect(avatar?.shadowRoot?.querySelector("button")).toHaveAccessibleName("Ada")
  })

  it("takes random instead of an id", async () => {
    const { container, update } = show({ random: 1 })
    const avatar = container.querySelector("portre-avatar")
    expect(avatar).toHaveAttribute("random", "1")
    expect(avatar).not.toHaveAttribute("code")

    await update({ random: true })
    expect(avatar).toHaveAttribute("random", "")
    await update({ id, random: false })
    expect(avatar).not.toHaveAttribute("random")
  })

  it("names a ready-made portrait in full, unless the title is empty", async () => {
    const { container, update } = show({ id: "einstein" })
    const avatar = container.querySelector("portre-avatar")
    expect(avatar?.shadowRoot?.querySelector("button")).toHaveAccessibleName("Albert Einstein")

    await update({ id: "einstein", title: "" })
    expect(avatar?.shadowRoot?.querySelector("button")).toBeNull()
  })

  it("turns things off and changes with its props", async () => {
    const { container, update, unmount } = show({ id })
    const avatar = container.querySelector("portre-avatar")
    await update({ id: "nobody", size: 48, popOut: true, reactions: false, blink: false })

    expect(avatar).toHaveAttribute("code", "nobody")
    expect(avatar).toHaveAttribute("pop-out", "true")
    expect(avatar).toHaveAttribute("reactions", "false")
    expect(avatar).toHaveStyle({ width: "48px", height: "48px" })
    expect(avatar?.shadowRoot?.querySelector(".portrait-float")).not.toBeNull()

    unmount()
    expect(avatar?.shadowRoot?.innerHTML).toBe("")
  })
})

it("publishes the props that it takes", () => {
  expectTypeOf<PublishedProps>().branded.toEqualTypeOf<PortreProps>()
})
