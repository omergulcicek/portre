import { screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"

import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher"
import { renderWithProviders } from "@/test/render"

/** Paraglide reads the language from the window, the component reads the link from the router. */
function renderAt(initialPath: string, searchParams = "") {
  window.history.replaceState({}, "", `${initialPath}${searchParams}`)
  renderWithProviders(<LanguageSwitcher />, {
    route: { path: "/{-$lang}" },
    initialPath,
    searchParams
  })
}

afterEach(() => window.history.replaceState({}, "", "/"))

it("goes from English to Turkish in one click and keeps the portrait", async () => {
  renderAt("/", "?p=a010203")

  const link = await screen.findByRole("link", { name: "TR: Switch to Turkish" })

  expect(link).toHaveTextContent(/^TR$/)
  expect(link).toHaveAttribute("href", "/tr?p=a010203")
})

it("goes from Turkish to English in one click and keeps the portrait", async () => {
  renderAt("/tr", "?p=a010203")

  const link = await screen.findByRole("link", { name: "EN: İngilizceye geç" })

  expect(link).toHaveTextContent(/^EN$/)
  expect(link).toHaveAttribute("href", "/?p=a010203")
})

it("adds no empty query when no portrait is picked yet", async () => {
  renderAt("/")

  expect(await screen.findByRole("link")).toHaveAttribute("href", "/tr")
})
