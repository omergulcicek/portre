import { useEffect, useState } from "react"

import { typeStep } from "@/features/portraits/helpers/portre-code"
import type { OptionTexts } from "@/features/portraits/helpers/portre-code"
import { prefersStill } from "@/features/portraits/helpers/prefers-still"

const KEY_TIME = 28

/** The texts as somebody types them, one letter at a time, until they are `goal`. */
export function useTyping(goal: OptionTexts) {
  const [shown, setShown] = useState(goal)
  const next = typeStep(shown, goal)

  useEffect(() => {
    if (next === shown) return
    const timer = prefersStill()
      ? setTimeout(() => setShown(goal))
      : setTimeout(() => setShown(next), KEY_TIME)
    return () => clearTimeout(timer)
  }, [shown, next, goal])

  return shown
}
