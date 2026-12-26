import { useState } from "react"

import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"

/** Nobody goes back further, and the list does not grow for ever. */
const MOST = 100

/**
 * Remembers every portrait the address had, whoever changed it. Returns the way back to the one before,
 * or `undefined` while there is none.
 */
export function useUndo(code: string | undefined, onCodeChange: (code: string) => void) {
  // An address without a code shows the default portrait, and the way back leads to its code.
  const current = code ?? encodePortrait(DEFAULT_PORTRAIT)
  const [shown, setShown] = useState(current)
  const [past, setPast] = useState<readonly string[]>([])
  const last = past.at(-1)

  if (current !== shown) {
    setShown(current)
    // Back at the one before, also with the button of the browser, so that step is gone.
    setPast(current === last ? past.slice(0, -1) : [...past, shown].slice(-MOST))
  }

  return last === undefined ? undefined : () => onCodeChange(last)
}
