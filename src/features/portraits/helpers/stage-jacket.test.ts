import { expect, it } from "vitest"

import { STAGE_BUST, stageOnBody } from "@/features/portraits/helpers/stage-jacket"

const commands = (path: string) => path.replace(/[^A-Za-z]/g, "")

it("draws the jacket of a singer of a bust and of any body with the same commands", () => {
  for (const height of ["short", "medium", "tall"] as const)
    for (const build of ["slim", "average", "broad"] as const)
      expect(Object.values(stageOnBody({ height, build })).map(commands)).toEqual(
        Object.values(STAGE_BUST).map(commands)
      )
})
