import { useEffect, useEffectEvent, useRef, useState } from "react"
import type { RefObject } from "react"

import {
  answerClicks,
  countClick,
  isStillClicking
} from "@/features/portraits/helpers/answer-clicks"
import { isHidden } from "@/features/portraits/helpers/is-hidden"
import { decodePortrait, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import { prefersStill } from "@/features/portraits/helpers/prefers-still"
import {
  answerChange,
  BLOW,
  CHEER,
  chooseFace,
  CLICK_TIMES,
  HOLD,
  mayStart
} from "@/features/portraits/helpers/reactions"
import type { Face, ReactionKind, Step } from "@/features/portraits/helpers/reactions"
import { GLIDE_TIME } from "@/features/portraits/hooks/use-expression"
import { useMomentsAlone } from "@/features/portraits/hooks/use-moments-alone"
import type { ClickAnswer, EffectName, Portrait } from "@/features/portraits/types/portrait.types"

/** As long as the animations in tailwind.css. */
const EFFECT_TIME = 1000

type ReactionOptions = {
  /** Holds the portrait. Off the screen it has no moments on its own. */
  frame: RefObject<HTMLElement | null>
  portrait: Portrait
  /** Goes up by one every time the code is copied. */
  copies: number
  /** Runs whenever the portrait starts to answer a click or to cheer. */
  onAnswer: (answer: ClickAnswer | "cheer") => void
}

/**
 * Decides what the face does now, by the rules in reactions.ts. Clicks made during an answer never
 * cut it short: they are counted, and choose what follows it.
 */
export function useReactions({ frame, portrait, copies, onAnswer }: ReactionOptions) {
  const [hovered, setHovered] = useState(false)
  const [reaction, setReaction] = useState<Face | null>(null)
  const [effect, setEffect] = useState<EffectName>()
  const music = portrait.headphones !== "none" && !isHidden("headphones", portrait)
  const alone = useMomentsAlone(frame, !hovered && reaction === null, music)
  const kind = useRef<ReactionKind | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const effectTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const clicks = useRef<number[]>([])
  /** An answer to a click is still showing, or on its way back to calm. */
  const busy = useRef(false)
  const waiting = useRef(false)

  useEffect(
    () => () => {
      clearTimeout(timer.current)
      clearTimeout(effectTimer.current)
    },
    []
  )

  const show = (step: Step, then: () => void) => {
    clearTimeout(timer.current)
    kind.current = step.kind
    setReaction(step)
    timer.current = setTimeout(then, step.time)
  }

  const calmDown = () => {
    clearTimeout(timer.current)
    kind.current = null
    setReaction(null)
  }

  /** Anything but a click also ends the counting of clicks. */
  const play = ([step, ...rest]: readonly Step[]) => {
    if (!step) return calmDown()
    busy.current = false
    waiting.current = false
    show(step, () => play(rest))
  }

  const addEffect = (name: EffectName) => {
    if (prefersStill()) return
    clearTimeout(effectTimer.current)
    setEffect(name)
    effectTimer.current = setTimeout(() => setEffect(undefined), EFFECT_TIME)
  }

  const answer = () => {
    const next = answerClicks(clicks.current)
    busy.current = true
    waiting.current = false
    show({ kind: "click", expression: next, time: CLICK_TIMES[next] }, () =>
      finish(next, performance.now())
    )
    onAnswer(next)
  }

  const finish = (last: ClickAnswer, now: number) => {
    // The second half of a double click is no reason to wink twice.
    const winkAgain = last === "wink" && answerClicks(clicks.current) === "wink"
    if (waiting.current && isStillClicking(clicks.current, now) && !winkAgain) return answer()

    waiting.current = false
    calmDown()
    timer.current = setTimeout(() => {
      busy.current = false
      if (waiting.current) answer()
    }, GLIDE_TIME)
  }

  const click = () => {
    if (!mayStart("click", kind.current)) return
    clicks.current = countClick(clicks.current, performance.now())
    if (busy.current) waiting.current = true
    else answer()
  }

  const blow = () => {
    play(BLOW)
    addEffect("breath")
  }

  const hold = () => {
    clicks.current = []
    busy.current = false
    waiting.current = false
    show(HOLD, blow)
  }

  const isPuffed = () => reaction?.expression === HOLD.expression

  const cheer = useEffectEvent(() => {
    // Copying again during the cheer is one cheer.
    if (kind.current === "copy" || !mayStart("copy", kind.current)) return
    play(CHEER)
    addEffect("confetti")
    onAnswer("cheer")
  })

  const lastCopies = useRef(copies)
  useEffect(() => {
    if (lastCopies.current === copies) return
    lastCopies.current = copies
    cheer()
  }, [copies])

  const code = encodePortrait(portrait)
  const lastCode = useRef(code)
  const notice = useEffectEvent((before: string, after: string) => {
    const step = answerChange(decodePortrait(before), decodePortrait(after))
    if (step && mayStart("choice", kind.current)) play([step])
  })
  useEffect(() => {
    if (lastCode.current === code) return
    notice(lastCode.current, code)
    lastCode.current = code
  }, [code])

  return {
    ...chooseFace(reaction, hovered, alone),
    effect,
    setHovered,
    click,
    /** Blows up the cheeks, until `release` blows the air out or `letGo` lets it out quietly. */
    hold,
    release: () => {
      if (isPuffed()) blow()
    },
    letGo: () => {
      if (isPuffed()) calmDown()
    }
  }
}
