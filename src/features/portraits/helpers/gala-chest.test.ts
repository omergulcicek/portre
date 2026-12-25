import { expect, it } from "vitest"

import { GALA_BUST, galaOnBody } from "@/features/portraits/helpers/gala-chest"

const commands = (path: string) => path.replace(/[^A-Za-z]/g, "")

it("draws the dress of a star of a bust and of any body with the same commands", () => {
  for (const height of ["short", "medium", "tall"] as const)
    for (const build of ["slim", "average", "broad"] as const)
      expect(Object.values(galaOnBody({ height, build })).map(commands)).toEqual(
        Object.values(GALA_BUST).map(commands)
      )
})
