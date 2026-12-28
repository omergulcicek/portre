import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, expect, it, vi } from "vitest"

import { PortraitShare } from "@/features/portraits/components/PortraitShare"
import * as m from "@/paraglide/messages.js"
import { renderWithProviders } from "@/test/render"

afterEach(() => {
  vi.restoreAllMocks()
})

const LABELS = [m.share_on_whatsapp, m.share_on_x, m.share_on_linkedin]

it("opens each app with the ID and the link of the portrait in the text", async () => {
  const user = userEvent.setup()
  const open = vi.spyOn(window, "open").mockReturnValue(null)
  const onShare = vi.fn()
  renderWithProviders(
    <PortraitShare id="a0121" readyMade={false} disabled={false} onShare={onShare} />
  )

  for (const [index, label] of LABELS.entries()) {
    await user.click(screen.getByRole("button", { name: label() }))
    await vi.waitFor(() => expect(onShare).toHaveBeenCalledTimes(index + 1))
    const text = new URL(String(open.mock.lastCall?.[0])).searchParams.get("text")
    expect(text).toContain("My portrait ID is a0121.")
    expect(text).toMatch(/\/\?p=a0121$/)
  }
})

it("does not call a ready-made portrait the visitor's own", async () => {
  const user = userEvent.setup()
  const open = vi.spyOn(window, "open").mockReturnValue(null)
  renderWithProviders(<PortraitShare id="gandalf" readyMade disabled={false} />)

  await user.click(screen.getByRole("button", { name: m.share_on_x() }))
  const text = new URL(String(open.mock.lastCall?.[0])).searchParams.get("text")
  expect(text).not.toContain("My portrait ID")
  expect(text).toMatch(/\/\?p=gandalf$/)
})

it("copies only the link", async () => {
  const user = userEvent.setup()
  const onShare = vi.fn()
  renderWithProviders(
    <PortraitShare id="a0121" readyMade={false} disabled={false} onShare={onShare} />
  )

  await user.click(screen.getByRole("button", { name: m.share_copy_link() }))
  expect(await screen.findByRole("button", { name: m.snippet_copied() })).toBeVisible()
  expect(await navigator.clipboard.readText()).toMatch(/^https?:\/\/\S+\/\?p=a0121$/)
  expect(onShare).toHaveBeenCalledOnce()
})

it("says so when the link cannot be copied", async () => {
  const user = userEvent.setup()
  const onShare = vi.fn()
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"))
  renderWithProviders(
    <PortraitShare id="a0121" readyMade={false} disabled={false} onShare={onShare} />
  )

  await user.click(screen.getByRole("button", { name: m.share_copy_link() }))
  expect(await screen.findByRole("button", { name: m.share_copy_link_failed() })).toBeVisible()
  expect(onShare).not.toHaveBeenCalled()
})

it("has nothing to share for the ghost", () => {
  renderWithProviders(<PortraitShare id="nobody" readyMade={false} disabled />)
  for (const label of [...LABELS, m.share_copy_link]) {
    expect(screen.getByRole("button", { name: label() })).toBeDisabled()
  }
})
