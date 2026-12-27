import { act, screen } from "@testing-library/react"
import { beforeEach, expect, it, vi } from "vitest"

import { GithubStarButton } from "@/components/shared/GithubStarButton"
import { renderWithProviders } from "@/test/render"

const getRepoStars = vi.hoisted(() => vi.fn<() => Promise<number | null>>())
vi.mock("@/server/repo-stars.functions", () => ({ getRepoStars }))

beforeEach(() => {
  getRepoStars.mockReset()
})

it("shows the stars next to the star", async () => {
  getRepoStars.mockResolvedValue(1234)
  renderWithProviders(<GithubStarButton />)

  expect(await screen.findByText("1,234")).toBeInTheDocument()
  expect(screen.getByRole("link")).toHaveAccessibleName(/Stars: 1234/)
})

it("shows that there are no stars yet", async () => {
  getRepoStars.mockResolvedValue(0)
  renderWithProviders(<GithubStarButton />)

  expect(await screen.findByText("0")).toBeInTheDocument()
  expect(screen.getByRole("link")).toHaveAccessibleName(/Stars: 0/)
})

it("is only the star while the repo is private", async () => {
  getRepoStars.mockResolvedValue(null)
  renderWithProviders(<GithubStarButton />)
  await act(() => Promise.resolve())

  expect(getRepoStars).toHaveBeenCalled()
  expect(screen.getByRole("link")).toHaveAccessibleName(/^Star on GitHub ?\(opens in a new tab\)$/)
})

it("is only the star when the count does not arrive", async () => {
  getRepoStars.mockRejectedValue(new Error("offline"))
  renderWithProviders(<GithubStarButton />)
  await act(() => Promise.resolve())

  expect(getRepoStars).toHaveBeenCalled()
  expect(screen.getByRole("link")).toHaveAccessibleName(/^Star on GitHub ?\(opens in a new tab\)$/)
})
