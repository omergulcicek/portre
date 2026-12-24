import type { paraglideVitePlugin } from "@inlang/paraglide-js"

/** Shared by the site and the tests, so a fresh clone tests the same languages and addresses it builds. */
export const paraglideOptions: Parameters<typeof paraglideVitePlugin>[0] = {
  project: "./project.inlang",
  outdir: "./src/paraglide",
  // The URL alone decides the language: no redirect ever comes from a cookie or a header.
  strategy: ["url", "baseLocale"],
  urlPatterns: [
    // Without this entry, the Turkish home page comes out as `/tr/`, which the router redirects.
    {
      pattern: "/",
      localized: [
        ["tr", "/tr"],
        ["en", "/"]
      ]
    },
    {
      pattern: "/:path(.*)?",
      localized: [
        ["tr", "/tr/:path(.*)?"],
        ["en", "/:path(.*)?"]
      ]
    }
  ]
}
