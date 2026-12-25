import type { PortreOptions } from "@/features/portraits/types/portre.types"

/** Without animation these change nothing. */
const NEED_ANIMATION: readonly (keyof PortreOptions)[] = ["followPointer", "blink", "reactions"]

/** Whether another option switches this one off. It can not be chosen then and is not in the code. */
export function hasNoEffect(name: keyof PortreOptions, { animated }: PortreOptions) {
  return !animated && NEED_ANIMATION.includes(name)
}
