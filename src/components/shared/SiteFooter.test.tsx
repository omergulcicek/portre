import { screen, within } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"

import { SiteFooter } from "@/components/shared/SiteFooter"
import { renderWithProviders } from "@/test/render"

/** Paraglide reads the language from the window. */
function renderAt(path: string) {
  window.history.replaceState({}, "", path)
  renderWithProviders(<SiteFooter />)
}

const projectLinks = () =>
  within(screen.getByRole("list"))
    .getAllByRole("link")
    .map((link) => link.getAttribute("href"))

afterEach(() => window.history.replaceState({}, "", "/"))

it("shows three projects in Turkish", () => {
  renderAt("/tr")

  expect(projectLinks()).toEqual([
    "https://virastack.com/tr",
    "https://gitscout.io/tr",
    "https://takvim.omergulcicek.com"
  ])
  expect(screen.getByRole("contentinfo")).toHaveTextContent("ViraStack Start")
})

it("leaves the Turkish-only project out in English", () => {
  renderAt("/")

  expect(projectLinks()).toEqual(["https://virastack.com", "https://gitscout.io"])
})

it("has a link to buy the author a coffee", () => {
  renderAt("/tr")

  expect(screen.getByRole("link", { name: /^Bana kahve ısmarla/ })).toHaveAttribute(
    "href",
    "https://buymeacoffee.com/omergulcicek"
  )
})

it("links to the privacy page in the same language", () => {
  renderAt("/tr")

  expect(screen.getByRole("link", { name: "Gizlilik ve iletişim" })).toHaveAttribute(
    "href",
    "/tr/privacy"
  )
})
