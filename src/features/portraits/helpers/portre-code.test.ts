import { describe, expect, it } from "vitest"

import {
  DEFAULT_OPTIONS,
  SNIPPET_LANGUAGES
} from "@/features/portraits/constants/portre-options.constants"
import { highlightCode } from "@/features/portraits/helpers/highlight-code"
import { optionTexts, portreCode, typeStep } from "@/features/portraits/helpers/portre-code"
import type { PortreOptions, SnippetLanguage } from "@/features/portraits/types/portre.types"

const code = (options: Partial<PortreOptions>, language: SnippetLanguage) =>
  portreCode("b0", optionTexts({ ...DEFAULT_OPTIONS, ...options }, language), language)

const CHANGED = { popOut: true, size: 200, followPointer: false, blink: false, reactions: false }

describe("html", () => {
  it("writes nothing but the code of the portrait and a title for the defaults", () => {
    expect(code({}, "html")).toBe(`<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/portre@1"
></script>

<portre-avatar
  code="b0"
  label="Portre"
></portre-avatar>`)
  })

  it("writes the options as attributes", () => {
    expect(code(CHANGED, "html")).toContain(`<portre-avatar
  code="b0"
  label="Portre"
  pop-out
  size="200"
  follow-pointer="false"
  blink="false"
  reactions="false"
></portre-avatar>`)
  })
})

describe("react", () => {
  it("writes nothing but the code of the portrait and a title for the defaults", () => {
    expect(code({}, "react")).toBe(`import { Portre } from "portre/react"

<Portre
  id="b0"
  title="Portre"
/>`)
  })

  it("writes the options as props", () => {
    expect(code(CHANGED, "react")).toContain(`<Portre
  id="b0"
  title="Portre"
  popOut
  size={200}
  followPointer={false}
  blink={false}
  reactions={false}
/>`)
  })
})

describe("vue", () => {
  it("writes nothing but the code of the portrait and a title for the defaults", () => {
    expect(code({}, "vue")).toBe(`<script setup>
import { Portre } from "portre/vue"
</script>

<template>
  <Portre
    id="b0"
    title="Portre"
  />
</template>`)
  })

  it("binds the options that are no text", () => {
    expect(code(CHANGED, "vue")).toContain(`  <Portre
    id="b0"
    title="Portre"
    pop-out
    :size="200"
    :follow-pointer="false"
    :blink="false"
    :reactions="false"
  />`)
  })
})

it.each([
  ["html", 'animated="false"'],
  ["react", "animated={false}"],
  ["vue", ':animated="false"']
] as const)("leaves out what has no effect without animation in %s", (language, still) => {
  const text = code({ animated: false, blink: false, reactions: false }, language)

  expect(text).toContain(still)
  expect(text).not.toMatch(/blink|reactions/)
})

it.each(SNIPPET_LANGUAGES)("colors the $label code without changing it", ({ id: language }) => {
  const text = code(CHANGED, language)
  // Every length, as it is while the code is being typed.
  for (let end = 0; end <= text.length; end++) {
    const pieces = highlightCode(text.slice(0, end))
    expect(pieces.map((piece) => piece.text).join("")).toBe(text.slice(0, end))
  }
})

it("deletes before it writes, a letter at a time", () => {
  const goal = optionTexts({ ...DEFAULT_OPTIONS, size: 64 }, "react")
  let shown = optionTexts({ ...DEFAULT_OPTIONS, popOut: true }, "react")
  const steps: string[] = []
  for (let next = typeStep(shown, goal); next !== shown; next = typeStep(shown, goal)) {
    shown = next
    steps.push(shown.popOut + shown.size)
  }

  expect(steps.slice(0, 8)).toEqual(["popOu", "popO", "pop", "po", "p", "", "s", "si"])
  expect(shown).toEqual(goal)
})

it("lets the head of a full body rise out as well", () => {
  expect(code({ popOut: true, fullBody: true }, "react")).toContain("popOut")
  expect(code({ popOut: true, fullBody: true }, "html")).toContain("  pop-out\n  full-body\n")
})

it("leaves out the title of a ready-made portrait, which has one", () => {
  for (const { id } of SNIPPET_LANGUAGES) {
    const text = portreCode("einstein", optionTexts(DEFAULT_OPTIONS, id), id)
    expect(text).toContain('"einstein"')
    expect(text).not.toMatch(/title=|label=/)
  }
})

it("names the brand after the address of the site", () => {
  const text = (language: SnippetLanguage) =>
    portreCode("brand", optionTexts(DEFAULT_OPTIONS, language), language)
  expect(text("react")).toContain('title="portre.io"')
  expect(text("html")).toContain('label="portre.io"')
})
