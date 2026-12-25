import { expect, it } from "vitest"

import { decodePortrait } from "@/features/portraits/helpers/portrait-code"
import { seededId } from "@/features/portraits/helpers/seeded-id"

it("never changes who belongs to a text, or avatars on other sites would turn into somebody else", () => {
  // A failure here after adding an option: keep the new option out of `seededId`, and leave these alone.
  expect(["1", "2", "A", "ayşe", "user@site"].map(seededId)).toMatchInlineSnapshot(`
    [
      "a11241401076160002003",
      "a30e1230004456200200",
      "a33e70110073340011001",
      "a0327041012703030100",
      "a05941210033360305001",
    ]
  `)
})

it("gives different texts different people that everybody can draw", () => {
  const ids = Array.from({ length: 2000 }, (_, index) => seededId(String(index)))

  expect(new Set(ids).size).toBe(ids.length)
  expect(ids.map(decodePortrait)).not.toContain(null)
})

it("puts nobody next to somebody alike", () => {
  const dark = ["caramel", "cocoa", "espresso"]
  const people = Array.from({ length: 2000 }, (_, index) =>
    decodePortrait(seededId(String(index + 1)))
  )
  people.forEach((one, index) => {
    const next = people[index + 1]
    if (!one || !next) return
    expect(dark.includes(one.skin) && dark.includes(next.skin), `${index + 1}`).toBe(false)
    expect(one.hair, `${index + 1}`).not.toBe(next.hair)
    expect(one.hairColor, `${index + 1}`).not.toBe(next.hairColor)
    expect(one.background, `${index + 1}`).not.toBe(next.background)
  })
})
