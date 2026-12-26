import { expect, it } from "vitest"

import { robotsTxt } from "@/helpers/robots-txt"

const [previews, everybody, sitemap] = robotsTxt("https://portre.io").split("\n\n")

it("lets the bots that preview a link fetch its image", () => {
  expect(previews).toContain("User-agent: WhatsApp")
  expect(previews).not.toContain("Disallow")
})

it("keeps the others from the images, and from nothing on the page", () => {
  expect(everybody).toBe("User-agent: *\nDisallow: /og/\nDisallow: /_serverFn/")
  expect(sitemap).toContain("https://portre.io/sitemap.xml")
})
