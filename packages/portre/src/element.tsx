import { createRoot } from "react-dom/client"
import type { Root } from "react-dom/client"

import { Portre } from "@/features/portraits/components/Portre"
import { needsWardrobe } from "@/features/portraits/helpers/needs-wardrobe"
import { encodePortrait, randomPortrait } from "@/features/portraits/helpers/portrait-code"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"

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
  #live = false
  /** Whoever `random` picked stays until the page is loaded again. */
  #anybody: string | undefined

  connectedCallback() {
    this.#live = true
    this.#draw()
  }

  attributeChangedCallback() {
    this.#draw()
  }

  /** Ends its timers and listeners. A tag that only moves is connected again right after this. */
  disconnectedCallback() {
    this.#live = false
    this.#root?.unmount()
    this.#root = undefined
  }

  #draw() {
    if (!this.#live) return
    const props = readAttributes(this, () => (this.#anybody ??= encodePortrait(randomPortrait())))
    // What the page shows until then stays: the drawing of the server, or the portrait before.
    if (needsWardrobe(props.id)) return void loadWardrobe().then(() => this.#draw())
    this.#root ??= this.#open()
    this.#root.render(<Portre {...props} />)
  }

  #open() {
    // First, so that a browser without shared sheets keeps the drawing of the server.
    const shared = sharedSheet()
    const shadow = this.shadowRoot ?? this.attachShadow({ mode: "open" })
    shadow.adoptedStyleSheets = [shared]
    return createRoot(shadow)
  }
}

// Two copies of this file on one page are fine, the first one draws them all.
if (tags && !tags.get(TAG)) tags.define(TAG, PortreAvatar)
