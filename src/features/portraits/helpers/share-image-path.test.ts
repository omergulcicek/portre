import { expect, it } from "vitest"

import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import { shareImagePath } from "@/features/portraits/helpers/share-image-path"

const code = encodePortrait({ ...DEFAULT_PORTRAIT, hair: "afro" })

it("points to the image of the portrait, with a version for the caches", () => {
  expect(shareImagePath(code)).toMatch(new RegExp(`^/og/${code}\\.png\\?v=\\d+$`))
})

it("gives one portrait one address, even when its code has parts that are not known here", () => {
  expect(shareImagePath(`${code}0000000zz`)).toBe(shareImagePath(code))
})

it.each([undefined, "", "a1", "123", "a344423941201112347", "../../etc"])(
  "leaves the image of the site in place for %s",
  (broken) => {
    expect(shareImagePath(broken)).toBeNull()
  }
)
