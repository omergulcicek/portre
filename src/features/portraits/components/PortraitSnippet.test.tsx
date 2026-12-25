import { act, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, expect, it, vi } from "vitest"

import { PortraitSnippet } from "@/features/portraits/components/PortraitSnippet"
import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import { renderWithProviders } from "@/test/render"

const snippet = (id: string, ...options: string[]) =>
  `import { Portre } from "portre/react"\n\n<Portre\n${[`id="${id}"`, `title="${id === "brand" ? "portre.io" : "Portre"}"`, ...options].map((line) => `  ${line}\n`).join("")}/>`

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

const shownCode = () => screen.getByRole("group", { name: "Use it on your site" }).textContent

/** The letters come one by one, slower on a busy machine. */
const TYPING = { timeout: 4000 }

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

it("shows a code that works for a broken link", () => {
  renderWithProviders(<PortraitSnippet code={'?"?'} />)

  expect(shownCode()).toBe(snippet(defaultCode))
})

it("tries a code nobody has, together with the options", async () => {
  vi.spyOn(console, "warn").mockImplementation(() => {})
  const user = userEvent.setup()
  renderWithProviders(<PortraitSnippet code={defaultCode} />)
  const invalid = screen.getByRole("switch", { name: "Try an invalid code" })

  await user.click(invalid)
  await user.click(screen.getByRole("switch", { name: /Pop out/ }))

  await vi.waitFor(() => expect(shownCode()).toBe(snippet("nobody", "popOut")), TYPING)
  expect(document.querySelector(".portrait-float")).toBeInTheDocument()
  await user.click(screen.getByRole("button", { name: "Copy" }))
  expect(await navigator.clipboard.readText()).toBe(shownCode())

  await user.click(invalid)
  expect(shownCode()).toBe(snippet(defaultCode, "popOut"))
  expect(document.querySelector(".portrait-float")).not.toBeInTheDocument()
})

it("shows the brand by its name, instead of an invalid code", async () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
  const user = userEvent.setup()
  renderWithProviders(<PortraitSnippet code={defaultCode} />)
  const brand = screen.getByRole("switch", { name: "Brand mark" })
  const invalid = screen.getByRole("switch", { name: "Try an invalid code" })

  await user.click(brand)
  await vi.waitFor(() => expect(shownCode()).toBe(snippet("brand")), TYPING)
  expect(warn).not.toHaveBeenCalled()

  await user.click(invalid)
  expect(brand).not.toBeChecked()
  await user.click(brand)
  expect(invalid).not.toBeChecked()
  await user.click(brand)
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

it("writes the chosen options, and only the ones that do something", async () => {
  const user = userEvent.setup()
  renderWithProviders(<PortraitSnippet code={defaultCode} />)
  const option = (name: RegExp) => screen.getByRole("switch", { name })

  await user.click(option(/Pop out/))
  await user.click(screen.getByRole("radio", { name: "64" }))
  await user.click(option(/Blinks/))
  await vi.waitFor(
    () => expect(shownCode()).toBe(snippet(defaultCode, "popOut", "size={64}", "blink={false}")),
    TYPING
  )
  expect(screen.getByRole("radio", { checked: true })).toHaveAccessibleName("64")

  await user.click(option(/Moves/))
  await vi.waitFor(
    () => expect(shownCode()).toBe(snippet(defaultCode, "popOut", "size={64}", "animated={false}")),
    TYPING
  )
  expect(option(/Follows/)).toBeDisabled()
  expect(option(/Blinks/)).toBeDisabled()
  expect(option(/Reacts/)).toBeDisabled()
})

it("copies the whole code while it is still being typed", async () => {
  const user = userEvent.setup()
  renderWithProviders(<PortraitSnippet code={defaultCode} />)

  await user.click(screen.getByRole("switch", { name: /Follows/ }))
  await user.click(screen.getByRole("button", { name: "Copy" }))

  expect(await navigator.clipboard.readText()).toBe(snippet(defaultCode, "followPointer={false}"))
})

it("leaves the options to the visitor", () => {
  vi.useFakeTimers()
  renderWithProviders(<PortraitSnippet code={defaultCode} />)

  act(() => vi.advanceTimersByTime(20_000))

  expect(shownCode()).toBe(snippet(defaultCode))
})

it("offers three languages, with React open", async () => {
  const user = userEvent.setup()
  renderWithProviders(<PortraitSnippet code={defaultCode} />)

  expect(screen.getByRole("tablist", { name: "Use it on your site" })).toBeInTheDocument()
  expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual(["React", "Vue", "HTML"])
  expect(screen.getByRole("tab", { selected: true })).toHaveTextContent("React")
  expect(screen.getByText("npm install portre")).toBeInTheDocument()

  await user.click(screen.getByRole("tab", { name: "React" }))
  await user.keyboard("{ArrowLeft}{Enter}")

  expect(screen.getByRole("tab", { selected: true })).toHaveTextContent("HTML")
  expect(screen.getByRole("tabpanel", { name: "HTML" })).toBeInTheDocument()
  expect(screen.queryByText("npm install portre")).not.toBeInTheDocument()
})

it("keeps the options and copies the code of the open tab", async () => {
  vi.spyOn(console, "warn").mockImplementation(() => {})
  const user = userEvent.setup()
  renderWithProviders(<PortraitSnippet code={defaultCode} />)
  const copied = async () => {
    await user.click(screen.getByRole("button", { name: "Copy" }))
    return navigator.clipboard.readText()
  }
  await user.click(screen.getByRole("switch", { name: /Pop out/ }))
  await user.click(screen.getByRole("radio", { name: "64" }))
  await user.click(screen.getByRole("switch", { name: /Follows/ }))
  await user.click(screen.getByRole("switch", { name: "Try an invalid code" }))

  await user.click(screen.getByRole("tab", { name: "Vue" }))
  // At once: only an option types itself, not a tab.
  expect(shownCode()).toContain(
    '    id="nobody"\n    title="Portre"\n    pop-out\n    :size="64"\n    :follow-pointer="false"\n  />'
  )
  expect(await copied()).toBe(shownCode())

  await user.click(screen.getByRole("tab", { name: "HTML" }))
  expect(shownCode()).toContain(
    '  code="nobody"\n  label="Portre"\n  pop-out\n  size="64"\n  follow-pointer="false"\n></portre-avatar>'
  )
  expect(await copied()).toBe(shownCode())

  await user.click(screen.getByRole("tab", { name: "React" }))
  expect(shownCode()).toBe(snippet("nobody", "popOut", "size={64}", "followPointer={false}"))
  expect(screen.getByRole("switch", { name: /Pop out/ })).toBeChecked()
})

it("has the options below the portrait and before the code", () => {
  renderWithProviders(<PortraitSnippet code={defaultCode} />)
  const order = [
    screen.getByRole("button", { name: "Example portrait" }),
    screen.getByRole("switch", { name: /Pop out/ }),
    screen.getByRole("switch", { name: "Try an invalid code" }),
    screen.getByRole("tablist"),
    screen.getByRole("group", { name: "Use it on your site" })
  ]

  for (const [index, element] of order.slice(1).entries())
    expect(order[index]?.compareDocumentPosition(element)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
})

it("says that the tag works in other frameworks, only next to the HTML", async () => {
  const user = userEvent.setup()
  renderWithProviders(<PortraitSnippet code={undefined} />)

  expect(screen.queryByText(/Angular, Svelte/)).not.toBeInTheDocument()
  await user.click(screen.getByRole("tab", { name: "HTML" }))
  expect(screen.getByText(/Angular, Svelte/)).toBeVisible()
})
