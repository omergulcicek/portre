import { useState } from "react"

import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"

/** Nobody goes back further, and the list does not grow for ever. */
const MOST = 100

/**
 * Remembers every portrait the address had, whoever changed it. Returns the way back to the one before
 * and the way forward again, each `undefined` while there is none.
 */
export function useUndo(code: string | undefined, onCodeChange: (code: string) => void) {
  // An address without a code shows the default portrait, and the way back leads to its code.
  const current = code ?? encodePortrait(DEFAULT_PORTRAIT)
  const [shown, setShown] = useState(current)
  const [past, setPast] = useState<readonly string[]>([])
  const [future, setFuture] = useState<readonly string[]>([])
  const last = past.at(-1)
  const next = future.at(-1)

  if (current !== shown) {
    setShown(current)
    if (current === last) {
      // Back at the one before, also with the button of the browser, so that step is gone.
      setPast(past.slice(0, -1))
      setFuture([...future, shown].slice(-MOST))
    } else {
      setPast([...past, shown].slice(-MOST))
      // Forward again is one step less of the way, and anything new ends it.
      setFuture(current === next ? future.slice(0, -1) : [])
    }
  }

  return {
    undo: last === undefined ? undefined : () => onCodeChange(last),
    redo: next === undefined ? undefined : () => onCodeChange(next)
  }
}
