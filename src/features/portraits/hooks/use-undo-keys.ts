import { useEffect, useEffectEvent } from "react"

type UndoKeys = {
  /** `undefined` while there is nothing to go back to. */
  undo: (() => void) | undefined
  /** `undefined` while nothing was taken back. */
  redo: (() => void) | undefined
}

/** A text that is being written has an undo of its own. */
const WRITING =
  "textarea, [contenteditable], input:not([type=radio], [type=checkbox], [type=button])"

function stepOf({ key, metaKey, ctrlKey, altKey, shiftKey }: KeyboardEvent) {
  if (!(metaKey || ctrlKey) || altKey) return undefined
  if (key.toLowerCase() === "z") return shiftKey ? "redo" : "undo"
  // Windows and Linux have this one as well.
  return key.toLowerCase() === "y" && ctrlKey && !shiftKey ? "redo" : undefined
}

/** Undo and redo from the keyboard, as in every editor: Cmd or Ctrl with Z, and Shift for the way forward. */
export function useUndoKeys({ undo, redo }: UndoKeys) {
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.defaultPrevented) return
    if (event.target instanceof Element && event.target.closest(WRITING)) return
    const step = stepOf(event)
    const go = step === "undo" ? undo : step === "redo" ? redo : undefined
    // Without a step the keys stay with the browser, which may have a use for them.
    if (!go) return
    event.preventDefault()
    go()
  })

  useEffect(() => {
    const listen = (event: KeyboardEvent) => onKey(event)
    window.addEventListener("keydown", listen)
    return () => window.removeEventListener("keydown", listen)
  }, [])
}
