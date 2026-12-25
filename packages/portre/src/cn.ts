/** Takes the place of the `cn` of the site, see vite.config.ts. */
export function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
