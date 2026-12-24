import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { PortraitDownload } from "@/features/portraits/components/PortraitDownload"
import { DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import * as m from "@/paraglide/messages.js"

const png = new Blob(["png"], { type: "image/png" })
let sources: string[]
let saved: string[]
let readable: boolean

beforeEach(() => {
  sources = []
  saved = []
  readable = true
  // jsdom neither loads images nor draws on a canvas.
  vi.stubGlobal(
    "Image",
    class {
      onload = () => {}
      onerror = () => {}
      set src(source: string) {
        sources.push(source)
        queueMicrotask(() => (readable ? this.onload() : this.onerror()))
      }
    }
  )
  vi.stubGlobal("reportError", vi.fn())
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage: vi.fn()
  } as unknown as RenderingContext)
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((done) => done(png))
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
    this: HTMLAnchorElement
  ) {
    saved.push(this.download)
  })
  URL.createObjectURL = vi.fn(() => "blob:portre")
  URL.revokeObjectURL = vi.fn()
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  Reflect.deleteProperty(URL, "createObjectURL")
  Reflect.deleteProperty(URL, "revokeObjectURL")
})

it("saves the portrait as portre.png, standing still and at full size", async () => {
  const user = userEvent.setup()
  render(<PortraitDownload portrait={DEFAULT_PORTRAIT} />)

  await user.click(screen.getByRole("button", { name: m.studio_download() }))

  await vi.waitFor(() => expect(saved).toEqual(["portre.png"]))
  expect(URL.createObjectURL).toHaveBeenCalledWith(png)
  const drawing = decodeURIComponent(sources[0] ?? "")
  expect(drawing).toContain('width="1024"')
  expect(drawing).not.toContain("portrait-blink")
  expect(screen.getByRole("status")).toBeEmptyDOMElement()
})

it("says so when it fails, and takes the message back when it works", async () => {
  const user = userEvent.setup()
  render(<PortraitDownload portrait={DEFAULT_PORTRAIT} />)
  const button = screen.getByRole("button", { name: m.studio_download() })

  readable = false
  await user.click(button)
  expect(await screen.findByText(m.studio_download_failed())).toBeVisible()
  expect(saved).toEqual([])

  readable = true
  await user.click(button)
  await vi.waitFor(() => expect(saved).toHaveLength(1))
  expect(screen.getByRole("status")).toBeEmptyDOMElement()
})

it("saves the ghost too, with its eyes inside their outline", async () => {
  const user = userEvent.setup()
  render(<PortraitDownload portrait={null} />)

  await user.click(screen.getByRole("button", { name: m.studio_download() }))

  await vi.waitFor(() => expect(saved).toEqual(["portre.png"]))
  const drawing = decodeURIComponent(sources[0] ?? "")
  expect(drawing).toMatch(/clip-path="url\(#[^"]*-eye-166\)"/)
  expect(drawing).not.toContain("portrait-float")
})
