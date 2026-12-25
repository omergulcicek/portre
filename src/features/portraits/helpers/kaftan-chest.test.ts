import { expect, it } from "vitest"

import { KAFTAN_BUST, kaftanOnBody } from "@/features/portraits/helpers/kaftan-chest"

const commands = (path: string) => path.replace(/[^A-Za-z]/g, "")

it("draws the kaftan of a bust and of any body with the same commands", () => {
  for (const height of ["short", "medium", "tall"] as const)
    for (const build of ["slim", "average", "broad"] as const)
      expect(Object.values(kaftanOnBody({ height, build })).map(commands)).toEqual(
        Object.values(KAFTAN_BUST).map(commands)
      )
})
