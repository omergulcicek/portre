declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

/** Only the real site is counted: not localhost, a preview, or a copy that somebody else hosts. */
const HOST = "portre.io"
const MEASUREMENT_ID = "G-64ESQ4F5MC"

type AnalyticsEvent =
  | "portrait_create"
  | "portrait_download"
  | "portrait_share"
  | "id_copy"
  | "snippet_copy"
  | "prompt_copy"

/** gtag.js reads only `arguments` objects from the queue, and skips an array. */
function gtag(..._command: unknown[]) {
  window.dataLayer?.push(arguments)
}

/** The address without the portrait: what somebody made is nobody's business, and it is not a page. */
function pageAddress() {
  const url = new URL(window.location.href)
  url.searchParams.delete("p")
  return url.href
}

function loadScript() {
  const script = document.createElement("script")
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`
  document.head.append(script)
}

/** Starts Google Analytics on the real site. The script waits until the browser has nothing to do. */
export function startAnalytics(host = window.location.hostname) {
  if (host !== HOST || window.dataLayer) return

  window.dataLayer = []
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  })
  // Before `js`, or the first page view goes out with the real address.
  gtag("set", {
    page_location: pageAddress(),
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  })
  gtag("js", new Date())
  gtag("config", MEASUREMENT_ID)

  // Safari has no requestIdleCallback.
  if ("requestIdleCallback" in window) window.requestIdleCallback(loadScript, { timeout: 3000 })
  else setTimeout(loadScript, 2000)
}

/** Counts something a visitor did. Off the real site it does nothing. */
export function trackEvent(event: AnalyticsEvent) {
  gtag("event", event)
}

let created = false

/** Once per visit: the number says how many made a portrait, not how many options they tried. */
export function trackCreate() {
  if (created) return
  created = true
  trackEvent("portrait_create")
}
