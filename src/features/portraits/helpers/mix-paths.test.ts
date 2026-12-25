import { expect, it } from "vitest"

import { bodyOutline, BUST_OUTLINE } from "@/features/portraits/helpers/body-outline"
import { mixPaths } from "@/features/portraits/helpers/mix-paths"

const commands = (path: string) => path.replace(/[^A-Za-z]/g, "")

it("is the first path at the start, the second at the end, and halfway in between", () => {
  expect(mixPaths("M0 10L-4 2.5Z", "M10 20L4 3.5Z", 0)).toBe("M0 10L-4 2.5Z")
  expect(mixPaths("M0 10L-4 2.5Z", "M10 20L4 3.5Z", 0.5)).toBe("M5 15L0 3Z")
  expect(mixPaths("M0 10L-4 2.5Z", "M10 20L4 3.5Z", 1)).toBe("M10 20L4 3.5Z")
})

it.each(["shape", "sides", "legs"] as const)(
  "turns the %s of a bust into the one of every body",
  (name) => {
    for (const height of ["short", "medium", "tall"] as const) {
      for (const build of ["slim", "average", "broad"] as const) {
        const outline = bodyOutline({ height, build })
        expect(commands(outline[name])).toBe(commands(BUST_OUTLINE[name]))
      }
    }
  }
)
