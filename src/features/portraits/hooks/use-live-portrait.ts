import { useRef } from "react"
import type { MouseEvent, PointerEvent } from "react"

import { playHop } from "@/features/portraits/helpers/play-hop"
import { usePress } from "@/features/portraits/hooks/use-press"
import { useReactions } from "@/features/portraits/hooks/use-reactions"
import { useSwing } from "@/features/portraits/hooks/use-swing"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type LivePortraitOptions = {
  /** `null` is the ghost. */
  portrait: Portrait | null
  /** Goes up by one every time the code is copied, and the portrait cheers. */
  copies: number
  reactions?: boolean
  animated?: boolean
  /** What it does while it is held down, instead of a bubble. */
  onPower?: () => void
  /** Runs at the start of every press, before it is known to be a hold. */
  onPrepare?: () => void
  /** A click does the same. */
  powerOnClick?: boolean
}

/** Where the button was clicked, from -1 (left) to 1 (right). A key press is in the middle. */
function clickedSide({ detail, clientX, currentTarget }: MouseEvent<HTMLElement>) {
  if (detail === 0) return 0
  const { left, width } = currentTarget.getBoundingClientRect()
  return Math.max(-1, Math.min(1, ((clientX - left) / width) * 2 - 1))
}

/** `frame` goes around the drawing, `face` to the Portrait and `press` to a button on it. */
export function useLivePortrait<T extends HTMLElement>(options: LivePortraitOptions) {
  const frame = useRef<T>(null)
  const side = useRef(0)
  const { expression, look, effect, setHovered, click, hold, release, letGo } = useReactions({
    ...options,
    frame,
    onAnswer: (answer) => {
      // A dizzy head already sways, a jump on top would be too much.
      if (answer !== "dizzy") playHop(frame.current, answer === "cheer" ? 0 : side.current)
    }
  })
  const nudge = useSwing(frame, expression === "dizzy")
  const press = usePress({
    onClick: (event) => {
      if (options.onPower && options.powerOnClick) return options.onPower()
      side.current = clickedSide(event)
      click()
      nudge(side.current)
    },
    onHold: options.onPower ?? hold,
    onRelease: options.onPower ? letGo : release,
    onCancel: letGo
  })

  return {
    frame,
    face: { mood: expression, look, effect },
    press: {
      ...press,
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        options.onPrepare?.()
        press.onPointerDown(event)
      },
      onPointerEnter: () => setHovered(true),
      onPointerLeave: () => {
        press.onPointerLeave()
        setHovered(false)
      }
    }
  }
}
