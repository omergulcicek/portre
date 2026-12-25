import { BRAND_ID, BRAND_TITLE } from "@/features/portraits/constants/brand.constants"
import {
  DEFAULT_OPTIONS,
  OPTION_ORDER
} from "@/features/portraits/constants/portre-options.constants"
import { hasNoEffect } from "@/features/portraits/helpers/has-no-effect"
import { isReadyMade } from "@/features/portraits/helpers/is-ready-made"
import type { PortreOptions, SnippetLanguage } from "@/features/portraits/types/portre.types"

/** An empty text is an option that is not in the code. */
export type OptionTexts = Record<keyof PortreOptions, string>

/** `followPointer` in React, `follow-pointer` in HTML and Vue. */
function optionName(name: keyof PortreOptions, language: SnippetLanguage) {
  return language === "react"
    ? name
    : name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
}

/** Only what is different from the default is written, and nothing that has no effect. */
export function optionTexts(options: PortreOptions, language: SnippetLanguage): OptionTexts {
  const text = (option: keyof PortreOptions) => {
    const value = options[option]
    if (value === DEFAULT_OPTIONS[option]) return ""
    if (hasNoEffect(option, options)) return ""
    const name = optionName(option, language)
    if (value === true) return name
    if (language === "react") return `${name}={${value}}`
    return `${language === "vue" ? ":" : ""}${name}="${value}"`
  }
  return Object.fromEntries(OPTION_ORDER.map((name) => [name, text(name)])) as OptionTexts
}

/**
 * The code of a portrait. Everything has a line of its own, so that it fits
 * next to the example.
 */
export function portreCode(id: string, texts: OptionTexts, language: SnippetLanguage) {
  // A ready-made portrait brings its own name. Any other has the name of the site, to be replaced.
  const title = isReadyMade(id)
    ? []
    : [`${language === "html" ? "label" : "title"}="${id === BRAND_ID ? BRAND_TITLE : "Portre"}"`]
  const written = OPTION_ORDER.map((name) => texts[name]).filter(Boolean)
  const attributes = (indent: string, ...lines: string[]) =>
    [...lines, ...written].map((line) => `${indent}${line}\n`).join("")

  switch (language) {
    case "html":
      return `<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/portre@1"
></script>

<portre-avatar
${attributes("  ", `code="${id}"`, ...title)}></portre-avatar>`
    case "react":
      return `import { Portre } from "portre/react"

<Portre
${attributes("  ", `id="${id}"`, ...title)}/>`
    case "vue":
      return `<script setup>
import { Portre } from "portre/vue"
</script>

<template>
  <Portre
${attributes("    ", `id="${id}"`, ...title)}  />
</template>`
  }
}

/**
 * One key press on the way from the shown texts to the new ones. Whatever has to go is deleted
 * first, so the code does not grow just to shrink again. The same object when done.
 */
export function typeStep(shown: OptionTexts, goal: OptionTexts): OptionTexts {
  const deletes = OPTION_ORDER.some((name) => !goal[name].startsWith(shown[name]))
  let changed = false
  const next = { ...shown }
  for (const name of OPTION_ORDER) {
    if (shown[name] === goal[name]) continue
    if (goal[name].startsWith(shown[name])) {
      if (deletes) continue
      next[name] = goal[name].slice(0, shown[name].length + 1)
    } else next[name] = shown[name].slice(0, -1)
    changed = true
  }
  return changed ? next : shown
}
