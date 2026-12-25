import { THEMES } from "@/features/portraits/constants/themes.constants"

const IDS = new Set<string>(THEMES.flatMap(({ people }) => people.map(({ id }) => id)))

/** Whether this is the name of a ready-made portrait. It needs none of their drawings. */
export const isReadyMade = (id: string | undefined) => id !== undefined && IDS.has(id)
