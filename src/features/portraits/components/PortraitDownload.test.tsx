import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { PortraitDownload } from "@/features/portraits/components/PortraitDownload"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"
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
  render(<PortraitDownload portrait={DEFAULT_PORTRAIT} fullBody={false} />)

  await user.click(screen.getByRole("button", { name: m.studio_download() }))

  await vi.waitFor(() => expect(saved).toEqual(["portre.png"]))
  expect(URL.createObjectURL).toHaveBeenCalledWith(png)
  const drawing = decodeURIComponent(sources[0] ?? "")
  expect(drawing).toContain('width="1024"')
  expect(drawing).not.toContain("portrait-blink")
  expect(screen.getByRole("status")).toBeEmptyDOMElement()
})

it("names the file of a ready-made portrait after the person", async () => {
  await loadWardrobe()
  const user = userEvent.setup()
  render(<PortraitDownload portrait={decodePortrait("baris-manco")} fullBody={false} />)

  await user.click(screen.getByRole("button", { name: m.studio_download() }))

  await vi.waitFor(() => expect(saved).toEqual(["Barış Manço - portre.io.png"]))
})

it("saves the full body higher than wide, on its background", async () => {
  const user = userEvent.setup()
  render(<PortraitDownload portrait={DEFAULT_PORTRAIT} fullBody />)

  await user.click(screen.getByRole("button", { name: m.studio_download() }))

  await vi.waitFor(() => expect(saved).toEqual(["portre.png"]))
  const drawing = decodeURIComponent(sources[0] ?? "")
  expect(drawing).toContain('width="960" height="1600"')
  expect(drawing).toContain("portrait-leg-left")
  expect(drawing).toContain('width="360"')
})

it("says so when it fails, and takes the message back when it works", async () => {
  const user = userEvent.setup()
  render(<PortraitDownload portrait={DEFAULT_PORTRAIT} fullBody={false} />)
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
  render(<PortraitDownload portrait={null} fullBody={false} />)

  await user.click(screen.getByRole("button", { name: m.studio_download() }))

  await vi.waitFor(() => expect(saved).toEqual(["portre.png"]))
  const drawing = decodeURIComponent(sources[0] ?? "")
  expect(drawing).toMatch(/clip-path="url\(#[^"]*-eye-166\)"/)
  expect(drawing).not.toContain("portrait-float")
})

describe("on a phone", () => {
  const share = vi.fn<(data: ShareData) => Promise<void>>()

  beforeEach(() => {
    share.mockReset().mockResolvedValue()
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: query === "(pointer: coarse)" }))
    Object.assign(navigator, { share, canShare: () => true })
    return () => {
      Reflect.deleteProperty(navigator, "share")
      Reflect.deleteProperty(navigator, "canShare")
    }
  })

  const press = async () => {
    const user = userEvent.setup()
    render(<PortraitDownload portrait={DEFAULT_PORTRAIT} fullBody={false} />)
    await user.click(screen.getByRole("button", { name: m.studio_download() }))
    await vi.waitFor(() => expect(share).toHaveBeenCalledOnce())
  }

  it("opens the share sheet with nothing but the image, so it can go to the photos", async () => {
    await press()

    const data = share.mock.calls[0]?.[0]
    expect(Object.keys(data ?? {})).toEqual(["files"])
    expect(data?.files?.[0]).toMatchObject({ name: "portre.png", type: "image/png" })
    expect(saved).toEqual([])
  })

  it("does nothing more when the sheet is closed", async () => {
    share.mockRejectedValue(new DOMException("Closed", "AbortError"))
    await press()

    expect(saved).toEqual([])
    expect(screen.getByRole("status")).toBeEmptyDOMElement()
  })

  it("downloads the image when the sheet does not open", async () => {
    share.mockRejectedValue(new DOMException("Too late", "NotAllowedError"))
    await press()

    await vi.waitFor(() => expect(saved).toEqual(["portre.png"]))
  })

  it("downloads the image when the browser cannot share files", async () => {
    Object.assign(navigator, { canShare: () => false })
    const user = userEvent.setup()
    render(<PortraitDownload portrait={DEFAULT_PORTRAIT} fullBody={false} />)
    await user.click(screen.getByRole("button", { name: m.studio_download() }))

    await vi.waitFor(() => expect(saved).toEqual(["portre.png"]))
    expect(share).not.toHaveBeenCalled()
  })
})
