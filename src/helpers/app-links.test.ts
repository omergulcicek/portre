import { expect, it } from "vitest"

import { appLinks } from "@/helpers/app-links"

it("opens a portrait in the app, and leaves a ready-made one on the site", () => {
  const components = appLinks.applinks.details.flatMap((detail) => detail.components)
  expect(components.map((component) => component["/"])).toEqual(["/", "/tr", "/tr/"])

  for (const { "?": query } of components) {
    const matcher = new RegExp(`^${query.p.replaceAll("?", ".").replaceAll("*", ".*")}$`)
    expect("a25a41320070422004012").toMatch(matcher)
    expect("albert-einstein").not.toMatch(matcher)
  }
})
