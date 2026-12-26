import { readFileSync } from "node:fs"

import { beforeAll, expect, it } from "vitest"

import { decodePortrait } from "@/features/portraits/helpers/portrait-code"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"

beforeAll(loadWardrobe)

it("shows codes in the readme that are portraits", () => {
  const readme = readFileSync(`${import.meta.dirname}/../README.md`, "utf8")
  const codes = [...readme.matchAll(/ (?:code|id)="([^"]+)"/g)].map(([, code = ""]) => code)

  expect(codes).toHaveLength(5)
  expect(codes.map(decodePortrait)).not.toContain(null)
})
