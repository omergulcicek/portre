import { act, screen } from "@testing-library/react"
import { beforeEach, expect, it, vi } from "vitest"

import { siteConfig } from "@/config/site.config"

import { GithubStarLink } from "@/components/shared/GithubStarLink"
import { renderWithProviders } from "@/test/render"

const getRepoStars = vi.hoisted(() => vi.fn<() => Promise<number | null>>())
vi.mock("@/server/repo-stars.functions", () => ({ getRepoStars }))

beforeEach(() => {
  getRepoStars.mockReset()
})

it.each([0, 80])("invites to star the repo, with a count of %i", async (count) => {
  getRepoStars.mockResolvedValue(count)
  renderWithProviders(<GithubStarLink />)

  expect(await screen.findByText(String(count))).toBeInTheDocument()
  expect(screen.getByRole("link")).toHaveAttribute("href", siteConfig.links.github)
  expect(screen.getByRole("link")).toHaveAccessibleName(
    new RegExp(`^Star on GitHub.*Stars: ${count}`)
  )
})

it("works without a count", async () => {
  getRepoStars.mockRejectedValue(new Error("offline"))
  renderWithProviders(<GithubStarLink />)
  await act(() => Promise.resolve())

  expect(screen.getByRole("link")).toHaveAccessibleName(/^Star on GitHub ?\(opens in a new tab\)$/)
})
