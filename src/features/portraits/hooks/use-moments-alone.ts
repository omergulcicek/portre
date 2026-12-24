import { useEffect, useState } from "react"
import type { RefObject } from "react"

import { prefersStill } from "@/features/portraits/helpers/prefers-still"
import { momentAlone } from "@/features/portraits/helpers/reactions"
import type { Face } from "@/features/portraits/helpers/reactions"

/**
 * Small moments the face has on its own while nobody touches it. They start over after every
 * reaction, and wait while the tab is hidden or `frame` is off the screen.
 */
export function useMomentsAlone(
  frame: RefObject<HTMLElement | null>,
  resting: boolean,
  music: boolean
) {
  const [face, setFace] = useState<Face | null>(null)

  useEffect(() => {
    if (!resting || prefersStill()) return

    let onScreen = true
    let timer: ReturnType<typeof setTimeout> | undefined
    const play = (turn: number) => {
      const moment = momentAlone(turn, music)
      setFace(moment.face)
      timer = setTimeout(() => play(turn + 1), moment.time)
    }
    const restart = () => {
      clearTimeout(timer)
      if (document.hidden || !onScreen) setFace(null)
      else play(0)
    }

    const observer = new IntersectionObserver((entries) => {
      const seen = entries.at(-1)?.isIntersecting ?? true
      if (seen === onScreen) return
      onScreen = seen
      restart()
    })

    restart()
    if (frame.current) observer.observe(frame.current)
    document.addEventListener("visibilitychange", restart)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      document.removeEventListener("visibilitychange", restart)
      setFace(null)
    }
  }, [frame, resting, music])

  return face
}
