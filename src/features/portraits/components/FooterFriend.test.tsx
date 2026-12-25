import { act, fireEvent, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { siteConfig } from "@/config/site.config"

import { FooterFriend } from "@/features/portraits/components/FooterFriend"
import { readingTime } from "@/features/portraits/helpers/reading-time"
import * as m from "@/paraglide/messages.js"
import { renderWithProviders } from "@/test/render"

const friend = () => screen.getByRole("button", { name: m.friend_talk() })

const { repoPublic } = siteConfig

// jsdom has no animations.
beforeEach(() => {
  siteConfig.repoPublic = true
  Element.prototype.animate = vi.fn<Element["animate"]>()
})

afterEach(() => {
  siteConfig.repoPublic = repoPublic
  vi.useRealTimers()
  Reflect.deleteProperty(Element.prototype, "animate")
})

const wait = (time: number) => act(() => vi.advanceTimersByTime(time))
const said = () => screen.getByRole("dialog").textContent
const starLine = () => `${m.friend_star()} ${m.friend_star_link()}.`

it("grumbles first, then invites to star, then says goodbye", () => {
  vi.useFakeTimers()
  renderWithProviders(<FooterFriend />)

  fireEvent.click(friend())
  expect(said()).toContain(m.friend_grumble())
  expect(screen.queryByRole("link")).not.toBeInTheDocument()

  wait(readingTime(m.friend_grumble()))
  fireEvent.click(friend())
  expect(screen.getByRole("link")).toHaveAttribute("href", siteConfig.links.github)
  expect(said()).toBe(`${m.friend_star()} ${m.friend_star_link()} ${m.new_tab()}.`)

  wait(readingTime(starLine()))
  fireEvent.click(friend())
  expect(friend()).toHaveAttribute("aria-expanded", "false")
})

it("keeps a line until it can be read, and only hops for the clicks before that", () => {
  vi.useFakeTimers()
  renderWithProviders(<FooterFriend />)
  const readTime = readingTime(m.friend_grumble())
  const hops = () => vi.mocked(Element.prototype.animate).mock.calls.length

  fireEvent.click(friend())
  const before = hops()
  for (let time = 300; time < readTime; time += 300) {
    wait(300)
    fireEvent.click(friend())
  }
  expect(hops()).toBeGreaterThan(before)

  // None of them is waiting for its turn either.
  wait(300)
  expect(said()).toContain(m.friend_grumble())

  fireEvent.click(friend())
  expect(said()).toContain(m.friend_star())

  // The new line has its own time.
  wait(readingTime(starLine()) - 1)
  fireEvent.click(friend())
  expect(friend()).toHaveAttribute("aria-expanded", "true")
  expect(said()).toContain(m.friend_star())
})

it("moves on to the invitation and closes by itself, never before a line can be read", () => {
  vi.useFakeTimers()
  renderWithProviders(<FooterFriend />)

  fireEvent.click(friend())
  // Clicks do not put it off.
  wait(1000)
  fireEvent.click(friend())
  wait(readingTime(m.friend_grumble()) - 1000)
  expect(said()).toContain(m.friend_grumble())
  wait(1500)
  expect(said()).toContain(m.friend_star())

  wait(readingTime(starLine()))
  expect(friend()).toHaveAttribute("aria-expanded", "true")
  wait(2500)
  expect(friend()).toHaveAttribute("aria-expanded", "false")
})

it("treats a repeated key press like a click", () => {
  vi.useFakeTimers()
  renderWithProviders(<FooterFriend />)
  // A key press has no pointer behind it.
  const press = () => fireEvent.click(friend(), { detail: 0 })

  press()
  wait(500)
  press()
  expect(said()).toContain(m.friend_grumble())
  wait(readingTime(m.friend_grumble()) - 500)
  press()
  expect(said()).toContain(m.friend_star())
})

it("talks to the keyboard too, and Escape ends it", async () => {
  const user = userEvent.setup()
  renderWithProviders(<FooterFriend />)

  await user.tab()
  expect(friend()).toHaveFocus()
  await user.keyboard("{Enter}")
  expect(await screen.findByText(m.friend_grumble())).toBeInTheDocument()

  await user.keyboard("{Escape}")
  expect(friend()).toHaveAttribute("aria-expanded", "false")
  expect(friend()).toHaveFocus()
})

it.each([
  ["hops while it talks", false],
  ["talks without a hop with reduced motion", true]
])("%s", async (_, matches) => {
  const matchMedia = vi
    .spyOn(window, "matchMedia")
    .mockReturnValue(Object.assign(new EventTarget(), { matches }) as MediaQueryList)
  try {
    renderWithProviders(<FooterFriend />)
    fireEvent.click(friend())

    expect(await screen.findByText(m.friend_grumble())).toBeInTheDocument()
    expect(vi.mocked(Element.prototype.animate).mock.calls.length > 0).toBe(!matches)
  } finally {
    matchMedia.mockRestore()
  }
})

it("shows a sad face that a screen reader does not spell out", () => {
  renderWithProviders(<FooterFriend />)
  fireEvent.click(friend())

  expect(said()).toBe(`${m.friend_grumble()}\u00a0:(`)
  expect(screen.getByText(":(")).toHaveAttribute("aria-hidden", "true")
})

it("only grumbles while the repo is private", () => {
  siteConfig.repoPublic = false
  vi.useFakeTimers()
  renderWithProviders(<FooterFriend />)

  fireEvent.click(friend())
  expect(said()).toContain(m.friend_grumble())
  wait(readingTime(m.friend_grumble()) + 1500)
  expect(friend()).toHaveAttribute("aria-expanded", "false")
  expect(screen.queryByRole("link")).not.toBeInTheDocument()
})
