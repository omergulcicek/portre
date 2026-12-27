/** Opens X's post composer with the text filled in. */
export function xIntentUrl(text: string) {
  return `https://twitter.com/intent/tweet?${new URLSearchParams({ text }).toString()}`
}

/**
 * Opens WhatsApp with the text filled in. With a mouse it goes straight to WhatsApp Web, skipping
 * wa.me's "Use WhatsApp Web" page that opens a second tab; touch devices keep wa.me, which opens the app.
 * `encodeURIComponent` writes spaces as %20 rather than the "+" of URLSearchParams, which some
 * WhatsApp clients show literally.
 */
export function whatsappShareUrl(text: string) {
  const prefersWeb = typeof matchMedia === "function" && matchMedia("(pointer: fine)").matches
  const base = prefersWeb ? "https://web.whatsapp.com/send" : "https://wa.me/"
  return `${base}?text=${encodeURIComponent(text)}`
}
