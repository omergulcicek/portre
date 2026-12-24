import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"

import { PortraitSnippet } from "@/features/portraits/components/PortraitSnippet"
import {
  decodePortrait,
  DEFAULT_PORTRAIT,
  encodePortrait
} from "@/features/portraits/helpers/portrait-code"
import { renderWithProviders } from "@/test/render"

const snippet = (id: string) => `import { Portre } from "portre"\n\n<Portre id="${id}" />`

const shownCode = () => screen.getByRole("group", { name: "Use it in React" }).textContent

const defaultCode = encodePortrait(DEFAULT_PORTRAIT)

it("shows the default portrait while the address has no code", () => {
  renderWithProviders(<PortraitSnippet code={undefined} />)

  expect(shownCode()).toBe(snippet(defaultCode))
})

it("follows the portrait as it changes", () => {
  const long = encodePortrait({ ...DEFAULT_PORTRAIT, hair: "long" })
  const { rerender } = renderWithProviders(<PortraitSnippet code={defaultCode} />)

  rerender(<PortraitSnippet code={long} />)

  expect(long).not.toBe(defaultCode)
  expect(shownCode()).toBe(snippet(long))
})

it("shows the repaired code for an old or broken link", () => {
  const { rerender } = renderWithProviders(<PortraitSnippet code="a006" />)
  expect(shownCode()).toBe(snippet(encodePortrait(decodePortrait("a006"))))

  rerender(<PortraitSnippet code="???" />)
  expect(shownCode()).toBe(snippet(defaultCode))
})

it("copies exactly the code on screen, says so, then offers to copy again", async () => {
  const user = userEvent.setup()
  const onCopy = vi.fn()
  renderWithProviders(<PortraitSnippet code={defaultCode} onCopy={onCopy} />)

  const button = screen.getByRole("button", { name: "Copy" })
  expect(button.textContent).toBe("")
  await user.click(button)

  expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument()
  expect(onCopy).toHaveBeenCalledOnce()
  expect(screen.getByRole("status")).toHaveTextContent("Copied")
  expect(await navigator.clipboard.readText()).toBe(shownCode())

  expect(await screen.findByRole("button", { name: "Copy" }, { timeout: 3000 })).toBeInTheDocument()
  expect(screen.getByRole("status")).toBeEmptyDOMElement()
})

it("says what to do when the browser refuses to copy", async () => {
  const user = userEvent.setup()
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new DOMException("NotAllowedError"))
  const onCopy = vi.fn()
  renderWithProviders(<PortraitSnippet code={defaultCode} onCopy={onCopy} />)

  await user.click(screen.getByRole("button", { name: "Copy" }))

  expect(await screen.findByText(/couldn’t copy/i)).toBe(screen.getByRole("status"))
  expect(onCopy).not.toHaveBeenCalled()
  expect(screen.getByRole("button", { name: "Copy" })).toBeInTheDocument()
})
