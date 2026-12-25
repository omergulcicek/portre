import { createElement, useCallback, useEffect, useRef, useState } from "react"
import type { RefObject } from "react"

import { TrickArms } from "@/features/portraits/components/TrickArms"
import { nextTrick } from "@/features/portraits/helpers/next-trick"
import type { Shown } from "@/features/portraits/helpers/next-trick"
import { prefersStill } from "@/features/portraits/helpers/prefers-still"
import type { TrickPlayer, TrickShown } from "@/features/portraits/helpers/trick-player"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/**
 * The tricks of the full character in `frame`. `showOff` starts one, or goes on to the next. They
 * end on their own, and at once when `active` ends, on another tab, or when it leaves
 * the screen.
 */
export function useTricks(
  frame: RefObject<HTMLElement | null>,
  portrait: Portrait | null,
  { active, onScreen }: { active: boolean; onScreen: boolean }
) {
  const [shown, setShown] = useState<TrickShown | null>(null)
  const player = useRef<TrickPlayer>(undefined)
  const latest = useRef(portrait)
  const history = useRef<Shown>({ seen: [] })
  /** Goes up at every end, so a trick that is still loading does not start after it. */
  const round = useRef(0)

  useEffect(() => {
    latest.current = portrait
  }, [portrait])

  const stop = useCallback(() => {
    round.current += 1
    player.current?.stop()
    player.current = undefined
  }, [])

  const playable = active && portrait !== null
  useEffect(() => {
    // Coming onto the screen or leaving it runs this again, and so ends a trick too.
    if (playable) return stop
  }, [playable, onScreen, stop])

  const showOff = async () => {
    const started = round.current
    const { createTrickPlayer } = await import("@/features/portraits/helpers/trick-player")
    const now = latest.current
    if (started !== round.current || !frame.current || !now) return

    player.current ??= createTrickPlayer({
      frame: frame.current,
      portrait: () => latest.current ?? now,
      onShow: setShown
    })
    const next = nextTrick(history.current, now, prefersStill())
    history.current = next.shown
    player.current.play(next.name)
  }

  if (!shown || !portrait) return { showOff, playing: false, drawing: {} }
  const { trick, beat } = shown
  return {
    showOff,
    playing: true,
    /** For the Portrait, over what its face does otherwise. */
    drawing: {
      mood: beat.expression,
      look: beat.look ?? ("ahead" as const),
      hatOff: beat.hatOff,
      followPointer: false,
      props: {
        front: trick.front?.(portrait),
        behind: trick.behind?.(portrait),
        onHead: trick.onHead?.(portrait),
        overHair: createElement(TrickArms, { portrait })
      }
    }
  }
}
