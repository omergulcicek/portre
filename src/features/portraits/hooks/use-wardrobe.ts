import { useEffect, useSyncExternalStore } from "react"

import { getWardrobe, loadWardrobe, onWardrobe } from "@/features/portraits/helpers/wardrobe"

/**
 * Whether the ready-made portraits can be drawn. They load as soon as they are `wanted`. The server and
 * the first render of the browser agree that they can not.
 */
export function useWardrobe(wanted: boolean) {
  useEffect(() => {
    if (wanted) void loadWardrobe()
  }, [wanted])

  return useSyncExternalStore(
    onWardrobe,
    () => getWardrobe() !== undefined,
    () => false
  )
}
