import { createElement, Fragment } from "react"

import { TrickArms } from "@/features/portraits/components/TrickArms"
import { loadTrick } from "@/features/portraits/helpers/load-trick"
import { nextTrick } from "@/features/portraits/helpers/next-trick"
import type { Shown } from "@/features/portraits/helpers/next-trick"
import { createTrickPlayer } from "@/features/portraits/helpers/trick-player"
import type { TrickShown } from "@/features/portraits/helpers/trick-player"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { Portrait } from "@/features/portraits/types/portrait.types"

/** For the Portrait, over what its face does otherwise. */
function drawTrick({ trick, beat }: TrickShown, portrait: Portrait) {
  const { character } = portrait
  const worn = { portrait, holding: character && getWardrobe()?.holding[character] }
  return {
    ...worn,
    mood: beat.expression,
    look: beat.look ?? ("ahead" as const),
    hatOff: beat.hatOff,
    followPointer: false,
    // The beats close the eyes when it suits them, and a blink of its own would come in between.
    blink: false,
    props: {
      front: trick.front?.(portrait),
      behind: trick.behind?.(portrait),
      onHead: trick.onHead?.(portrait),
      overBody: trick.overBody?.(portrait),
      overHair: [
        createElement(TrickArms, { ...worn, key: "arms" }),
        createElement(Fragment, { key: "body" }, trick.onBody?.(portrait))
      ]
    }
  }
}

async function chooseTrick(history: Shown, portrait: Portrait, still: boolean) {
  const { name, shown } = nextTrick(history, portrait, still)
  return { shown, trick: await loadTrick(name) }
}

/** All that a trick needs, in one file that is loaded with the first one. */
export const TRICK_STAGE = { createTrickPlayer, chooseTrick, drawTrick }
