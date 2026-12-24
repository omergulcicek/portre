import { useEffect, useRef } from "react"
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react"

import { HOLD_AFTER } from "@/features/portraits/helpers/reactions"

type PressOptions = {
  onClick: (event: MouseEvent<HTMLElement>) => void
  onHold: () => void
  onRelease: () => void
  /** The pointer left, the browser started to scroll, or the button lost the focus. */
  onCancel: () => void
}

/** A click that comes this long after a hold is the end of that hold. */
const SAME_PRESS = 300

/** Tells a click from holding the button down, with a pointer or with the space bar. */
export function usePress({ onClick, onHold, onRelease, onCancel }: PressOptions) {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const state = useRef<"up" | "down" | "held">("up")
  const wasHeld = useRef(false)
  const endedAt = useRef(-Infinity)

  const press = () => {
    state.current = "down"
    wasHeld.current = false
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      state.current = "held"
      wasHeld.current = true
      onHold()
    }, HOLD_AFTER)
  }

  const end = (then: () => void) => {
    if (state.current === "up") return
    const held = state.current === "held"
    clearTimeout(timer.current)
    state.current = "up"
    endedAt.current = performance.now()
    if (held) then()
  }

  const cancel = useRef(() => {})
  useEffect(() => {
    cancel.current = () => end(onCancel)
  })
  useEffect(() => {
    const onHide = () => document.hidden && cancel.current()
    document.addEventListener("visibilitychange", onHide)
    return () => {
      clearTimeout(timer.current)
      document.removeEventListener("visibilitychange", onHide)
    }
  }, [])

  return {
    onClick: (event: MouseEvent<HTMLElement>) => {
      const endOfHold = wasHeld.current && performance.now() - endedAt.current < SAME_PRESS
      wasHeld.current = false
      if (!endOfHold) onClick(event)
    },
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (event.isPrimary && event.button === 0 && !event.ctrlKey) press()
      else end(onCancel)
    },
    onPointerUp: () => end(onRelease),
    onPointerCancel: () => end(onCancel),
    onPointerLeave: () => end(onCancel),
    onPointerMove: ({ clientX, clientY, currentTarget }: PointerEvent<HTMLElement>) => {
      // A finger stays captured by the button, so leaving it fires no event.
      if (state.current === "up") return
      const { left, right, top, bottom } = currentTarget.getBoundingClientRect()
      if (clientX < left || clientX > right || clientY < top || clientY > bottom) end(onCancel)
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === " " && !event.repeat) press()
    },
    onKeyUp: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === " ") end(onRelease)
    },
    onBlur: () => end(onCancel),
    // The long-press menu of a phone. A mouse keeps its own menu.
    onContextMenu: (event: MouseEvent<HTMLElement>) => {
      if (state.current !== "up") event.preventDefault()
    }
  }
}
