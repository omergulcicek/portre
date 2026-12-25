import { useCallback, useEffect, useRef, useState } from "react"
import type { RefObject } from "react"

import type { CharacterId } from "@/features/portraits/constants/characters.constants"
import { FRAME_TIME } from "@/features/portraits/constants/frames.constants"
import type { Shown } from "@/features/portraits/helpers/next-trick"
import { prefersStill } from "@/features/portraits/helpers/prefers-still"
import type { TrickPlayer, TrickShown } from "@/features/portraits/helpers/trick-player"
import type { TRICK_STAGE } from "@/features/portraits/helpers/trick-stage"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { Portrait } from "@/features/portraits/types/portrait.types"

const loadStage = () => import("@/features/portraits/helpers/trick-stage")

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
  const [shown, setShown] = useState<(TrickShown & { character?: CharacterId }) | null>(null)
  const [stage, setStage] = useState<typeof TRICK_STAGE>()
  /** Its power is on until the end of it. */
  const [powered, setPowered] = useState(false)
  const waiting = useRef<ReturnType<typeof setTimeout>>(undefined)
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
    clearTimeout(waiting.current)
    setPowered(false)
    player.current?.stop()
    player.current = undefined
  }, [])

  const playable = (active || powered) && portrait !== null
  const character = portrait?.character
  const wardrobe = getWardrobe()
  const own = character && wardrobe?.powers[character]
  const closeUp = own !== undefined && wardrobe?.closeUps.includes(own)
  useEffect(() => {
    // Coming onto the screen or leaving it runs this again, and so ends a trick too. Another character
    // never goes on with it. Your own avatar does: its clothes can change in the middle of a dance.
    if (playable) return stop
  }, [playable, onScreen, character, stop])

  const play = async () => {
    const started = round.current
    const { TRICK_STAGE } = await loadStage()
    const asked = latest.current
    if (started !== round.current || !asked) return
    const chosen = await TRICK_STAGE.chooseTrick(history.current, asked, prefersStill())
    history.current = chosen.shown
    const now = latest.current
    if (started !== round.current || !frame.current || !now) return

    setStage(TRICK_STAGE)
    player.current ??= TRICK_STAGE.createTrickPlayer({
      frame: frame.current,
      portrait: () => latest.current ?? now,
      onShow: (step) => {
        setShown(step && { ...step, character: now.character })
        if (!step) setPowered(false)
      }
    })
    player.current.play(chosen.trick)
  }

  const showOff = () => {
    play().catch((error: unknown) => {
      stop()
      reportError(error)
    })
  }

  /** While it is pressed there is time to load the files. Later they would hold up the way to the full body. */
  const prepare = () => {
    if (!portrait) return
    loadStage()
      .then(({ TRICK_STAGE }) => TRICK_STAGE.chooseTrick(history.current, portrait, prefersStill()))
      // `showOff` tries again, and reports it.
      .catch(() => {})
  }

  /** Holding a character with a trick of its own starts that one. A bust first turns into a full body, unless it is a close-up. */
  const power = () => {
    if (active || shown) return showOff()
    if (powered) return
    setPowered(true)
    waiting.current = setTimeout(showOff, closeUp ? 0 : FRAME_TIME + 40)
  }

  const state = {
    showOff,
    prepare,
    power,
    powered,
    /** A bust shows from head to toe for this. */
    whole: powered && !closeUp,
    /** But only down to the hem of the clothes. */
    half: powered && own !== undefined && wardrobe?.halfBodies.includes(own) === true,
    playing: shown !== null
  }
  return {
    ...state,
    // The effect above comes after this drawing, which is already another character.
    drawing:
      shown && stage && portrait && shown.character === character
        ? stage.drawTrick(shown, portrait)
        : {}
  }
}
