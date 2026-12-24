import { useEffect, useEffectEvent, useRef, useState } from "react"
import type { RefObject } from "react"

import {
  answerClicks,
  countClick,
  isStillClicking
} from "@/features/portraits/helpers/answer-clicks"
import { bubbleSize, SMALLEST_POP } from "@/features/portraits/helpers/bubble"
import { isHidden } from "@/features/portraits/helpers/is-hidden"
import { decodePortrait, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import { prefersStill } from "@/features/portraits/helpers/prefers-still"
import {
  answerChange,
  CHEER,
  chooseFace,
  CLICK_TIMES,
  HOLD,
  mayStart,
  POP
} from "@/features/portraits/helpers/reactions"
import type { Face, ReactionKind, Step } from "@/features/portraits/helpers/reactions"
import { GLIDE_TIME } from "@/features/portraits/hooks/use-expression"
import { useMomentsAlone } from "@/features/portraits/hooks/use-moments-alone"
import type { ClickAnswer, Effect, Portrait } from "@/features/portraits/types/portrait.types"

/** As long as the animations in tailwind.css. */
const EFFECT_TIME = 1000

type ReactionOptions = {
  /** Holds the portrait. Off the screen it has no moments on its own. */
  frame: RefObject<HTMLElement | null>
  /** `null` is the ghost: a click always startles it, and holding it does nothing. */
  portrait: Portrait | null
  /** Goes up by one every time the code is copied. */
  copies: number
  /** Off, it answers nothing and only has its own moments. */
  reactions?: boolean
  /** Off, the face stays calm. */
  animated?: boolean
  /** Runs whenever the portrait starts to answer a click or to cheer. */
  onAnswer: (answer: ClickAnswer | "cheer") => void
}

/**
 * Decides what the face does now, by the rules in reactions.ts. Clicks made during an answer never
 * cut it short: they are counted, and choose what follows it.
 */
export function useReactions({
  frame,
  portrait,
  copies,
  reactions = true,
  animated = true,
  onAnswer
}: ReactionOptions) {
  const [hovered, setHovered] = useState(false)
  const [reaction, setReaction] = useState<Face | null>(null)
  const [effect, setEffect] = useState<Effect>()
  const answers = reactions && animated
  const answering = answers && (hovered || reaction !== null)
  const music =
    portrait !== null && portrait.headphones !== "none" && !isHidden("headphones", portrait)
  const alone = useMomentsAlone(frame, animated && !answering, music)
  const kind = useRef<ReactionKind | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const effectTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const clicks = useRef<number[]>([])
  /** An answer to a click is still showing, or on its way back to calm. */
  const busy = useRef(false)
  const waiting = useRef(false)
  const heldSince = useRef(0)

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

  const addEffect = (next: Effect) => {
    if (prefersStill()) return
    clearTimeout(effectTimer.current)
    setEffect(next)
    // A bubble stays until it pops or shrinks.
    if (next.name === "bubble") return
    effectTimer.current = setTimeout(() => setEffect(undefined), EFFECT_TIME)
  }

  const answer = () => {
    const next = portrait ? answerClicks(clicks.current) : "surprised"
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

  const pop = () => {
    play(POP)
    addEffect({ name: "pop", size: bubbleSize(performance.now() - heldSince.current) })
  }

  const shrink = () => {
    calmDown()
    addEffect({ name: "bubbleShrink", size: bubbleSize(performance.now() - heldSince.current) })
  }

  const hold = () => {
    if (!portrait) return
    clicks.current = []
    busy.current = false
    waiting.current = false
    heldSince.current = performance.now()
    show(HOLD, pop)
    addEffect({ name: "bubble" })
  }

  const isBlowing = () => reaction?.expression === HOLD.expression

  const cheer = useEffectEvent(() => {
    if (!answers) return
    // Copying again during the cheer is one cheer.
    if (kind.current === "copy" || !mayStart("copy", kind.current)) return
    play(CHEER)
    addEffect({ name: "confetti" })
    onAnswer("cheer")
  })

  const lastCopies = useRef(copies)
  useEffect(() => {
    if (lastCopies.current === copies) return
    lastCopies.current = copies
    cheer()
  }, [copies])

  const code = portrait && encodePortrait(portrait)
  const lastCode = useRef(code)
  const notice = useEffectEvent((before: string, after: string) => {
    const from = decodePortrait(before)
    const to = decodePortrait(after)
    const step = from && to && answerChange(from, to)
    if (answers && step && mayStart("choice", kind.current)) play([step])
  })
  useEffect(() => {
    if (lastCode.current === code) return
    if (lastCode.current && code) notice(lastCode.current, code)
    lastCode.current = code
  }, [code])

  return {
    ...chooseFace(answers ? reaction : null, answers && hovered, animated ? alone : null),
    effect: answers ? effect : undefined,
    setHovered,
    click,
    /** Blows a gum bubble, until `release` pops it or `letGo` takes it back quietly. */
    hold,
    release: () => {
      if (!isBlowing()) return
      if (bubbleSize(performance.now() - heldSince.current) < SMALLEST_POP) shrink()
      else pop()
    },
    letGo: () => {
      if (isBlowing()) shrink()
    }
  }
}
