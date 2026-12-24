import { useRef } from "react"
import type { MouseEvent, ReactNode } from "react"

import { ShuffleIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PartPicker } from "@/features/portraits/components/PartPicker"
import { Portrait } from "@/features/portraits/components/Portrait"
import { HOP_DURATION, hopFrames } from "@/features/portraits/helpers/hop"
import {
  decodePortrait,
  encodePortrait,
  randomPortrait
} from "@/features/portraits/helpers/portrait-code"
import { prefersStill } from "@/features/portraits/helpers/prefers-still"
import { usePress } from "@/features/portraits/hooks/use-press"
import { useReactions } from "@/features/portraits/hooks/use-reactions"
import { useSwing } from "@/features/portraits/hooks/use-swing"
import type { PartName, Portrait as PortraitData } from "@/features/portraits/types/portrait.types"
import * as m from "@/paraglide/messages.js"

type PortraitStudioProps = {
  code: string | undefined
  onCodeChange: (code: string) => void
  /** Goes up by one every time the code is copied, and the portrait cheers. */
  copies?: number
  /** Shown under the shuffle button. */
  children?: ReactNode
}

const GROUPS: readonly { id: string; label: () => string; parts: readonly PartName[] }[] = [
  { id: "face", label: m.part_face, parts: ["face", "skin", "eyes", "eyeColor", "nose", "beard"] },
  { id: "hair", label: m.part_hair, parts: ["hair", "hairColor"] },
  {
    id: "clothes",
    label: m.part_clothes,
    parts: ["clothes", "clothesColor", "headwear", "headwearColor", "background"]
  },
  {
    id: "accessories",
    label: m.group_accessories,
    parts: ["glasses", "headphones", "earrings", "necklace", "hairpin", "accessoryColor"]
  }
]

/** Only the character jumps; its frame and the page around it stay still. */
function hop(frame: HTMLElement | null, side: number) {
  if (prefersStill()) return
  for (const [part, keyframes] of Object.entries(hopFrames(side))) {
    for (const element of frame?.querySelectorAll(`.${part}`) ?? []) {
      // Added to the movement there is, so a jump never cuts off another one.
      element.animate(keyframes, { duration: HOP_DURATION, composite: "add" })
    }
  }
}

/** Where the button was clicked, from -1 (left) to 1 (right). A key press is in the middle. */
function clickedSide({ detail, clientX, currentTarget }: MouseEvent<HTMLElement>) {
  if (detail === 0) return 0
  const { left, width } = currentTarget.getBoundingClientRect()
  return Math.max(-1, Math.min(1, ((clientX - left) / width) * 2 - 1))
}

export function PortraitStudio({ code, onCodeChange, copies = 0, children }: PortraitStudioProps) {
  const frame = useRef<HTMLButtonElement>(null)
  const side = useRef(0)
  const portrait = decodePortrait(code)
  const { expression, look, effect, setHovered, click, hold, release, letGo } = useReactions({
    frame,
    portrait,
    copies,
    onAnswer: (answer) => {
      // A dizzy head already sways, a jump on top would be too much.
      if (answer !== "dizzy") hop(frame.current, answer === "cheer" ? 0 : side.current)
    }
  })
  const nudge = useSwing(frame, expression === "dizzy")
  const press = usePress({
    onClick: (event) => {
      side.current = clickedSide(event)
      click()
      nudge(side.current)
    },
    onHold: hold,
    onRelease: release,
    onCancel: letGo
  })

  const change = (next: PortraitData) => onCodeChange(encodePortrait(next))

  return (
    <main className="mx-auto grid w-full max-w-5xl gap-6 px-4 pt-4 pb-12 sm:px-6 md:grid-cols-2 md:gap-14 md:pt-8">
      {/* On a wide screen the portrait fills its column, unless the header, the button and two rows of
          people need the height: the whole column fits in the window. On an even lower window it
          scrolls with the page, or its end would stay out of reach for long. */}
      <section className="flex flex-col items-center gap-6 md:self-start md:[@media(min-height:36rem)]:sticky md:[@media(min-height:36rem)]:top-8">
        <h1 className="sr-only">{m.studio_title()}</h1>
        <button
          ref={frame}
          type="button"
          {...press}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => {
            press.onPointerLeave()
            setHovered(false)
          }}
          // Holding it on a phone selects nothing and opens no menu, and the page still scrolls.
          className="w-full max-w-64 cursor-pointer touch-manipulation rounded-portrait-0 outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-4 focus-visible:ring-ring md:max-w-[max(11rem,100dvh-25rem)]"
        >
          <Portrait
            portrait={portrait}
            mood={expression}
            look={look}
            effect={effect}
            animated
            title={m.studio_portrait_label()}
            className="w-full"
          />
        </button>
        <Button
          size="lg"
          onClick={() => change(randomPortrait())}
          className="h-11 rounded-2xl border-3 border-ink bg-turquoise font-semibold text-ink shadow-none hover:bg-turquoise-strong focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background active:bg-turquoise-strong"
        >
          <ShuffleIcon aria-hidden />
          {m.studio_shuffle()}
        </Button>
        {children}
      </section>

      {/* As tall as the fullest tab (Face from `lg` up, Accessories below), so the page below never
          moves. Measure again after adding a part, or options that start a new row. */}
      <Tabs
        defaultValue="face"
        className="min-h-270 min-w-0 gap-6 min-[360px]:min-h-230 lg:min-h-212"
      >
        <TabsList className="h-11 w-full shrink-0 rounded-2xl p-0">
          {GROUPS.map(({ id, label }) => (
            <TabsTrigger
              key={id}
              value={id}
              className="h-full rounded-2xl border-3 border-transparent px-1 font-semibold transition-colors hover:text-foreground focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background data-active:border-ink data-active:bg-turquoise data-active:text-ink data-active:shadow-none data-active:hover:text-ink"
            >
              {label()}
            </TabsTrigger>
          ))}
        </TabsList>
        {GROUPS.map(({ id, parts }) => (
          <TabsContent
            key={id}
            value={id}
            // A closing panel stays for a few frames; hidden, it does not push the page down.
            className="flex flex-col gap-6 rounded-lg focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background inert:hidden"
          >
            {parts.map((part) => (
              <PartPicker key={part} part={part} portrait={portrait} onChange={change} />
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </main>
  )
}
