import { createRoot } from "react-dom/client"
import type { Root } from "react-dom/client"

import { Portre } from "@/features/portraits/components/Portre"

import { ATTRIBUTES, readAttributes, TAG } from "./attributes"
import styles from "./portre.css?inline"

/** On a server the file only has to load, nothing makes an avatar there. */
const { HTMLElement: BrowserElement, customElements: tags } = globalThis as Partial<
  typeof globalThis
>
const Base = BrowserElement ?? (class {} as typeof HTMLElement)

let sheet: CSSStyleSheet | undefined

/** One sheet for every avatar on the page. */
function sharedSheet() {
  if (!sheet) {
    sheet = new CSSStyleSheet()
    sheet.replaceSync(styles)
  }
  return sheet
}

class PortreAvatar extends Base {
  static observedAttributes = ATTRIBUTES

  #root: Root | undefined

  connectedCallback() {
    // First, so that a browser without shared sheets keeps the drawing of the server.
    const shared = sharedSheet()
    const shadow = this.shadowRoot ?? this.attachShadow({ mode: "open" })
    shadow.adoptedStyleSheets = [shared]
    this.#root = createRoot(shadow)
    this.#draw()
  }

  attributeChangedCallback() {
    this.#draw()
  }

  /** Ends its timers and listeners. A tag that only moves is connected again right after this. */
  disconnectedCallback() {
    this.#root?.unmount()
    this.#root = undefined
  }

  #draw() {
    this.#root?.render(<Portre {...readAttributes(this)} />)
  }
}

// Two copies of this file on one page are fine, the first one draws them all.
if (tags && !tags.get(TAG)) tags.define(TAG, PortreAvatar)
