import { afterEach, describe, expect, it, vi } from "vitest"

import { whatsappShareUrl, xIntentUrl } from "@/helpers/share-urls"

it("fills X's composer with the whole text, line breaks and link included", () => {
  const text = "My portrait\n\nhttps://portre.io/?p=a01&x=2"

  expect(new URL(xIntentUrl(text)).searchParams.get("text")).toBe(text)
})

describe("whatsappShareUrl", () => {
  const TEXT = "My portrait\nhttps://portre.io/?p=a01"
  const pointer = (fine: boolean) =>
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query === "(pointer: fine)" && fine
    }))

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("opens wa.me on touch devices, encoding spaces as %20", () => {
    pointer(false)
    const url = whatsappShareUrl(TEXT)
    expect(url.startsWith("https://wa.me/?text=")).toBe(true)
    expect(url).not.toContain("+")
    expect(decodeURIComponent(url.slice("https://wa.me/?text=".length))).toBe(TEXT)
  })

  it("goes straight to WhatsApp Web with a mouse", () => {
    pointer(true)
    const url = new URL(whatsappShareUrl(TEXT))
    expect(url.origin + url.pathname).toBe("https://web.whatsapp.com/send")
    expect(url.searchParams.get("text")).toBe(TEXT)
  })
})
