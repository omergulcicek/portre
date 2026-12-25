import { act, screen } from "@testing-library/react"
import { beforeEach, expect, it, vi } from "vitest"

import { GithubLink } from "@/components/shared/GithubLink"
import * as m from "@/paraglide/messages.js"
import { renderWithProviders } from "@/test/render"

const getRepoStars = vi.hoisted(() => vi.fn<() => Promise<number | null>>())
vi.mock("@/server/repo-stars.functions", () => ({ getRepoStars }))

beforeEach(() => {
  getRepoStars.mockReset()
})

it("shows the stars next to the icon", async () => {
  getRepoStars.mockResolvedValue(1234)
  renderWithProviders(<GithubLink />)

  expect(await screen.findByText("1,234")).toBeInTheDocument()
  expect(screen.getByRole("link")).toHaveAccessibleName(/Stars: 1234/)
})

it("shows that there are no stars yet", async () => {
  getRepoStars.mockResolvedValue(0)
  renderWithProviders(<GithubLink />)

  expect(await screen.findByText("0")).toBeInTheDocument()
  expect(screen.getByRole("link")).toHaveAccessibleName(/Stars: 0/)
})

it("is only the icon while the repo is private", async () => {
  getRepoStars.mockResolvedValue(null)
  renderWithProviders(<GithubLink />)
  await act(() => Promise.resolve())

  expect(getRepoStars).toHaveBeenCalled()
  expect(screen.getByRole("link")).toHaveAccessibleName(m.github_link())
})

it("is only the icon when the count does not arrive", async () => {
  getRepoStars.mockRejectedValue(new Error("offline"))
  renderWithProviders(<GithubLink />)
  await act(() => Promise.resolve())

  expect(getRepoStars).toHaveBeenCalled()
  expect(screen.getByRole("link")).toHaveAccessibleName(m.github_link())
})
