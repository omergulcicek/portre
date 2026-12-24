/** Whether the visitor asked for less motion. Ask right before a movement, since it can change. */
export function prefersStill() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}
