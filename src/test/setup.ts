import "@testing-library/jest-dom/vitest"

import { cleanup } from "@testing-library/react"
import { afterEach } from "vitest"

// jsdom has no matchMedia.
window.matchMedia = (query) =>
  Object.assign(new EventTarget(), { matches: false, media: query }) as MediaQueryList

// jsdom has no IntersectionObserver. Everything counts as on the screen, until a test says otherwise.
window.IntersectionObserver = class implements IntersectionObserver {
  root = null
  rootMargin = ""
  scrollMargin = ""
  thresholds = []
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords = () => []
}

afterEach(cleanup)
