import { expect, it } from "vitest"

import { THEMES } from "@/features/portraits/constants/themes.constants"
import { themesFor } from "@/features/portraits/helpers/themes-for"

it("starts with the people from Turkey in Turkish, and ends with them in English", () => {
  expect(themesFor("tr").at(0)?.id).toBe("turkey")
  expect(themesFor("en").at(-1)?.id).toBe("turkey")
  expect(new Set(themesFor("tr"))).toEqual(new Set(THEMES))
  expect(themesFor("en")).toHaveLength(THEMES.length)
})
