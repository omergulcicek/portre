import { expect, it } from "vitest"

import { readSharedId } from "@/features/portraits/helpers/read-shared-id"

const CODE = "a012114270105700022002"

it.each([
  CODE,
  `  ${CODE}\n`,
  CODE.toUpperCase(),
  `https://portre.io/?p=${CODE}`,
  `https://portre.io/tr/?p=${CODE}&utm=x`,
  `Benim portre ID’m ${CODE}. Seninki ne?`,
  `My portrait ID is ${CODE}. What’s yours?\nhttps://portre.io/?p=${CODE}`
])("finds the code in %j", (text) => {
  expect(readSharedId(text)).toBe(CODE)
})

it("finds the name of a ready-made portrait", () => {
  expect(readSharedId("Gandalf")).toBe("gandalf")
  expect(readSharedId("https://portre.io/tr?p=jack-sparrow")).toBe("jack-sparrow")
})

it.each(["", "   ", "nobody", "a0121", "https://portre.io/tr", "azzzzzzzzzzzzzzzzzzzzzz"])(
  "finds nothing in %j",
  (text) => {
    expect(readSharedId(text)).toBeNull()
  }
)
