import { useEffect, useRef } from "react"

import { watchPointer } from "@/features/portraits/helpers/watch-pointer"

/**
 * Points the pupils at the pointer. It writes CSS variables instead of state, so moving the
 * mouse never re-renders the drawing.
 */
export function useGaze(enabled: boolean) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (enabled && ref.current) return watchPointer(ref.current)
  }, [enabled])

  return ref
}
