import { fetchWardrobe, PACKED } from "@/features/portraits/helpers/wardrobe-source"
import type { Wardrobe } from "@/features/portraits/types/wardrobe.types"

let loaded: Wardrobe | undefined
let failed = false
let loading: Promise<void> | undefined
const listeners = new Set<() => void>()

/** The names, the costumes and the things of the ready-made portraits, once they are here. */
export const getWardrobe = () => loaded ?? PACKED

/** There is nothing left to wait for, also when the file could not be loaded. */
export const isWardrobeSettled = () => getWardrobe() !== undefined || failed

export function onWardrobe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

/** For a file that brings them along, so nobody has to wait. */
export function provideWardrobe(wardrobe: Wardrobe) {
  loaded = wardrobe
}

/** Never fails: without the file a name is a ghost, and the next call tries again. */
export function loadWardrobe() {
  if (getWardrobe()) return Promise.resolve()
  loading ??= fetchWardrobe()
    .then((wardrobe) => {
      loaded = wardrobe
    })
    .catch((error: unknown) => {
      failed = true
      loading = undefined
      console.error("The ready-made portraits could not be loaded", error)
    })
    .then(() => listeners.forEach((listener) => listener()))
  return loading
}
