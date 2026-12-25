/** Moves the focus along to the heading, so the keyboard goes on from there. */
export function scrollToSection(id: string) {
  const section = document.getElementById(id)
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches
  section?.scrollIntoView({ behavior: still ? "instant" : "smooth" })
  section?.querySelector("h2")?.focus({ preventScroll: true })
}
