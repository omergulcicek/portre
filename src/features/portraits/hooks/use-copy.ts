import { useEffect, useState } from "react"

const SHOWN_MS = 2000

/** Copies a text, and says for a moment that it worked. A failure stays until the next try. */
export function useCopy(onCopy?: () => void) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")

  useEffect(() => {
    if (status !== "copied") return
    const timer = setTimeout(() => setStatus("idle"), SHOWN_MS)
    return () => clearTimeout(timer)
  }, [status])

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // No permission, or no clipboard at all outside HTTPS: the message says what to do instead.
      return setStatus("failed")
    }
    setStatus("copied")
    onCopy?.()
  }

  return { status, copy }
}
