import { expect, it } from "vitest"

import { GOWN_BUST, gownOnBody } from "@/features/portraits/helpers/gown-chest"

const commands = (path: string) => path.replace(/[^A-Za-z]/g, "")

it("draws the gown of a bust and of any body with the same commands", () => {
  for (const height of ["short", "medium", "tall"] as const)
    for (const build of ["slim", "average", "broad"] as const)
      expect(Object.values(gownOnBody({ height, build })).map(commands)).toEqual(
        Object.values(GOWN_BUST).map(commands)
      )
})
