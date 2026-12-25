import { useEffect, useEffectEvent, useRef, useState } from "react"

import { cn } from "cn"

import { siteConfig } from "@/config/site.config"

import { useOnScreen } from "@/hooks/use-on-screen"

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTrigger
} from "@/components/ui/popover"
import { PortraitGhost } from "@/features/portraits/components/PortraitGhost"
import { playHop } from "@/features/portraits/helpers/play-hop"
import { chooseFace } from "@/features/portraits/helpers/reactions"
import type { Face } from "@/features/portraits/helpers/reactions"
import { readingTime } from "@/features/portraits/helpers/reading-time"
import { useMomentsAlone } from "@/features/portraits/hooks/use-moments-alone"
import * as m from "@/paraglide/messages.js"

type Line = {
  id: "grumble" | "star"
  text: () => string
  /** How much longer it stays once it is read. A click in this time brings the next line. */
  linger: number
  face: Face
}

/** Faster clicks than this do not add up to a jump through the roof. */
const HOP_GAP = 250

/**
 * It sulks with a crooked mouth and looks away, then smiles at the visitor. The invitation stays long
 * enough to reach its link.
 */
const GRUMBLE: Line = {
  id: "grumble",
  text: m.friend_grumble,
  linger: 1500,
  face: { expression: "thoughtful", look: "aside" }
}
const STAR: Line = {
  id: "star",
  text: () => `${m.friend_star()} ${m.friend_star_link()}.`,
  linger: 2500,
  face: { expression: "smile" }
}
const LINES = [GRUMBLE, STAR]
const LINES_WITHOUT_REPO = [GRUMBLE]

/**
 * The ghost of the logo looks over the top edge of the footer. A click makes it hop and say a line; the next one comes by
 * itself or with another click. Clicks on a line that nobody can have read yet only make it hop.
 */
export function FooterFriend() {
  const stage = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLButtonElement>(null)
  const onScreen = useOnScreen(stage)
  const [hovered, setHovered] = useState(false)
  const [open, setOpen] = useState(false)
  const [line, setLine] = useState(0)
  const [reading, setReading] = useState(false)
  const shownAt = useRef(0)
  const hoppedAt = useRef(-Infinity)
  const lines = siteConfig.repoPublic ? LINES : LINES_WITHOUT_REPO
  const { id, text, linger, face } = lines[line] ?? GRUMBLE
  const alone = useMomentsAlone(frame, !open && !hovered, false)
  const { expression, look } = chooseFace(open ? face : null, hovered, alone)
  const readTime = readingTime(text())
  const time = readTime + linger
  const last = line === lines.length - 1

  const hop = () => {
    const now = performance.now()
    if (now - hoppedAt.current < HOP_GAP) return
    hoppedAt.current = now
    playHop(frame.current, 0)
  }

  const show = (next: number) => {
    shownAt.current = performance.now()
    setLine(next)
    hop()
  }
  const say = useEffectEvent(show)

  useEffect(() => {
    if (!open || (reading && last)) return
    const timer = setTimeout(() => {
      if (last) {
        setOpen(false)
        return
      }
      say(line + 1)
    }, time)
    return () => clearTimeout(timer)
  }, [open, line, time, last, reading])

  return (
    // The stage stays in place while the friend moves in it, so it can tell when it is on the screen.
    <div
      ref={stage}
      className="mx-auto flex h-22 w-full max-w-5xl justify-end overflow-hidden px-4 sm:px-6"
    >
      <Popover
        open={open}
        onOpenChange={(next, { reason }) => {
          if (!next && reason === "trigger-press") {
            if (performance.now() - shownAt.current < readTime) {
              hop()
              return
            }
            if (!last) {
              // Another click asks for the next line; only the last one closes.
              setReading(false)
              show(line + 1)
              return
            }
          }
          setReading(false)
          if (next) show(0)
          setOpen(next)
        }}
      >
        <PopoverTrigger
          ref={frame}
          aria-label={m.friend_talk()}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          className="size-22 cursor-pointer touch-manipulation rounded-t-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset"
        >
          {/* Only the drawing rises: the bubble hangs on the button and does not follow a transform. */}
          <PortraitGhost
            brand
            mood={expression}
            look={look}
            animated={onScreen}
            bare
            className={cn(
              "size-full transition-transform duration-500 ease-out motion-reduce:transition-none",
              !onScreen && "translate-y-3/4 motion-reduce:translate-y-0"
            )}
          />
        </PopoverTrigger>
        <PopoverContent
          // Always beside the friend, in the strip above the footer: over its head it would cover the
          // switches of the code section, and there is no room above it.
          side="left"
          collisionAvoidance={{ side: "none", align: "none", fallbackAxisSide: "none" }}
          // A mouse click would otherwise focus the link and keep the bubble open for good.
          initialFocus={(type) => type !== "mouse" && type !== "touch"}
          aria-label={m.friend_name()}
          onPointerEnter={() => setReading(true)}
          onPointerLeave={() => setReading(false)}
          onFocus={() => setReading(true)}
          onBlur={() => setReading(false)}
          className="max-w-[min(32rem,var(--available-width))] text-pretty"
        >
          <PopoverDescription aria-live="polite" aria-atomic>
            {id === "grumble" ? (
              <>
                {/* The sad face stays on the line of the last word, and is not read out as signs. */}
                {m.friend_grumble()}
                <span aria-hidden className="whitespace-nowrap">
                  {"\u00a0:("}
                </span>
              </>
            ) : (
              <>
                {m.friend_star()}{" "}
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xs font-semibold underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-2 focus-visible:ring-background"
                >
                  {m.friend_star_link()}
                  <span className="sr-only"> {m.new_tab()}</span>
                </a>
                .
              </>
            )}
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  )
}
