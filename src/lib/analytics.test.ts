import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { startAnalytics, trackCreate, trackEvent } from "@/lib/analytics"

const queue = () =>
  (window.dataLayer ?? []).map((command) => Array.from(command as ArrayLike<unknown>))
const script = () => document.querySelector("script[src*=googletagmanager]")

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
  delete window.dataLayer
  script()?.remove()
  window.history.replaceState(null, "", "/")
})

it("does nothing off the real site", () => {
  startAnalytics("localhost")
  trackEvent("id_copy")
  vi.runAllTimers()

  expect(window.dataLayer).toBeUndefined()
  expect(script()).toBeNull()
})

it("counts the page without the portrait in its address", () => {
  window.history.replaceState(null, "", "/tr?p=einstein&utm_source=x")
  startAnalytics("portre.io")
  vi.runAllTimers()

  expect(script()).not.toBeNull()
  const commands = queue().map(([command]) => command)
  expect(commands).toEqual(["consent", "set", "js", "config"])
  expect(queue()[1]?.[1]).toMatchObject({
    page_location: `${window.location.origin}/tr?utm_source=x`
  })
})

it("queues arguments objects, because gtag.js skips arrays", () => {
  startAnalytics("portre.io")

  expect(window.dataLayer?.some(Array.isArray)).toBe(false)
})

it("counts a new portrait once per visit", () => {
  startAnalytics("portre.io")
  trackCreate()
  trackCreate()

  expect(queue().filter(([, name]) => name === "portrait_create")).toHaveLength(1)
})
