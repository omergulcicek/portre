import { startTransition, useRef, useState } from "react"
import type { ReactNode } from "react"

import { ShuffleIcon } from "lucide-react"
import { cn } from "cn"

import { siteConfig } from "@/config/site.config"

import { useOnScreen } from "@/hooks/use-on-screen"

import { GithubStarLink } from "@/components/shared/GithubStarLink"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FullBodyToggle } from "@/features/portraits/components/FullBodyToggle"
import { PartPicker } from "@/features/portraits/components/PartPicker"
import { PeopleShortcut } from "@/features/portraits/components/PeopleShortcut"
import { PlayTrickButton } from "@/features/portraits/components/PlayTrickButton"
import { PortraitDownload } from "@/features/portraits/components/PortraitDownload"
import { PortraitIdBar } from "@/features/portraits/components/PortraitIdBar"
import { PortraitOrGhost } from "@/features/portraits/components/PortraitOrGhost"
import { PortraitShare } from "@/features/portraits/components/PortraitShare"
import { ShowOffButton } from "@/features/portraits/components/ShowOffButton"
import { UndoButton } from "@/features/portraits/components/UndoButton"
import { BRAND_ID } from "@/features/portraits/constants/brand.constants"
import { BODY_PARTS } from "@/features/portraits/constants/parts.constants"
import { signatureTrick } from "@/features/portraits/helpers/next-trick"
import {
  decodePortrait,
  DEFAULT_PORTRAIT,
  randomPortrait
} from "@/features/portraits/helpers/portrait-code"
import { changedId, portraitId } from "@/features/portraits/helpers/portrait-id"
import { useLivePortrait } from "@/features/portraits/hooks/use-live-portrait"
import { useShrink } from "@/features/portraits/hooks/use-shrink"
import { useTricks } from "@/features/portraits/hooks/use-tricks"
import { useUndo } from "@/features/portraits/hooks/use-undo"
import { useUndoKeys } from "@/features/portraits/hooks/use-undo-keys"
import type { PartName, Portrait as PortraitData } from "@/features/portraits/types/portrait.types"
import * as m from "@/paraglide/messages.js"

type PortraitStudioProps = {
  code: string | undefined
  onCodeChange: (code: string) => void
  /** Goes up by one every time the code is copied, and the portrait cheers. */
  copies?: number
  /** Runs after the ID is on the clipboard. */
  onCopy?: () => void
  /** Runs when a share window opens. */
  onShare?: () => void
  /** Shown below the options, where the portrait is still in the window. */
  children?: ReactNode
}

const GROUPS: readonly { id: string; label: () => string; parts: readonly PartName[] }[] = [
  {
    id: "face",
    label: m.part_face,
    parts: ["face", "skin", "eyes", "eyeColor", "nose", "mouth", "beard"]
  },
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
  },
  { id: "body", label: m.group_body, parts: BODY_PARTS }
]

/**
 * In a small window the tabs stay on the screen while the options scroll. Another tab starts from
 * its top, or a short one could show nothing but its empty end.
 */
function rewind(tabs: HTMLElement | null) {
  const list = tabs?.querySelector("[role=tablist]")
  if (!tabs || !list) return
  const passed = list.getBoundingClientRect().top - tabs.getBoundingClientRect().top
  if (passed > 0) window.scrollBy({ top: -passed, behavior: "instant" })
}

export function PortraitStudio({
  code,
  onCodeChange,
  copies = 0,
  onCopy,
  onShare,
  children
}: PortraitStudioProps) {
  const [tab, setTab] = useState("face")
  // Whoever opens a portrait by its address sees the ID from the start.
  const [opened] = useState(code !== undefined)
  // Each tab shows the part it is about, until the visitor asks for something else.
  const [view, setView] = useState<"tab" | "close" | "full">("tab")
  const fullBody = view === "full" || (view === "tab" && tab === "body")
  const dressing = view === "tab" && tab === "clothes"
  const tabs = useRef<HTMLDivElement>(null)
  const portrait = decodePortrait(code)
  const brand = code === BRAND_ID
  const shownId = portrait ? portraitId(portrait) : (code ?? "")
  const readyMade = portrait?.character !== undefined
  const powerful = portrait !== null && signatureTrick(portrait) !== undefined
  const { frame, face, press } = useLivePortrait<HTMLButtonElement>({
    portrait,
    copies,
    onPower: powerful ? () => tricks.power() : undefined,
    onPrepare: powerful ? () => tricks.prepare() : undefined,
    powerOnClick: fullBody
  })
  const onScreen = useOnScreen(frame)
  const stage = useShrink()
  const { undo, redo } = useUndo(code, onCodeChange)
  useUndoKeys({ undo, redo })
  const tricks = useTricks(frame, portrait, { active: fullBody, onScreen })
  const drawing = {
    portrait,
    brand,
    ...face,
    animated: onScreen,
    title: brand ? m.brand_label() : portrait ? m.studio_portrait_label() : m.ghost_label()
  }

  const toggleFullBody = () => {
    if (!fullBody) setView("full")
    else setView(tab === "body" ? "close" : "tab")
  }
  /** The ready-made portraits are about faces, whatever tab is open. Who asked for full bodies keeps them. */
  const showFace = () => setView((now) => (now === "full" ? now : "close"))

  const change = (next: PortraitData) => onCodeChange(changedId(next))

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 pt-4 pb-12 outline-none [--mini:clamp(4rem,20svh,9rem)] sm:px-6 md:gap-12"
    >
      {/* The portrait stays in the window next to the options and the ready-made portraits, so every
          choice shows at once. On a phone it stays above them, and this box is not in the way. */}
      <div className="max-md:contents md:portrait-columns md:gap-y-6 md:pt-[calc(var(--portrait)*0.261-1.5rem)] md:[--portrait:clamp(13rem,100dvh-15.25rem,var(--portrait-column))]">
        {/* The background and the hair above it fill a square of `--portrait` together: 0.261 of it is for
          the hair, and that room is always there. The background is level with the tabs. On a wide screen
          it fills its column, unless the header and the buttons need the height: the whole column fits in
          the window. */}
        <section className="flex flex-col items-center gap-6 max-md:contents md:sticky md:top-[calc(var(--portrait)*0.261+0.25rem)] md:self-start">
          <h1 className="sr-only">{m.studio_title()}</h1>
          {/* On a phone it shrinks at the top while the options scroll. Its box keeps the full height, so
            the page does not get shorter, and the background hides what scrolls behind it and takes the
            taps on it. The rest of the box lets them through. It overlaps the tab bar a little, or a
            thin line would show between them. */}
          <div
            ref={stage}
            // A small portrait grows for its trick, over the options, and goes back when it ends.
            data-grown={tricks.powered || tricks.playing || undefined}
            className="flex w-full justify-center max-md:pointer-events-none max-md:sticky max-md:top-2 max-md:z-20 max-md:h-64 max-md:shrink-0 max-md:portrait-stage max-md:before:pointer-events-auto max-md:before:absolute max-md:before:-inset-x-4 max-md:before:-top-2 max-md:before:h-[calc(var(--portrait)+1.125rem)] max-md:before:bg-background"
          >
            <div className="@container relative w-full max-w-(--portrait) self-start max-md:mt-[calc(var(--portrait)*0.261)]">
              <button
                ref={frame}
                type="button"
                {...press}
                {...(tricks.playing &&
                  !powerful && {
                    onClick: tricks.showOff,
                    onPointerDown: undefined,
                    onKeyDown: undefined
                  })}
                // Holding it on a phone selects nothing and opens no menu, and the page still scrolls.
                className="pointer-events-auto relative block w-full cursor-pointer touch-manipulation rounded-[18.3%/24.8%] outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-4 focus-visible:ring-ring"
              >
                <PortraitOrGhost
                  {...drawing}
                  {...((fullBody || tricks.powered) && tricks.drawing)}
                  fullBody={fullBody || dressing || tricks.whole}
                  frame={(dressing && !tricks.whole) || tricks.half ? "waist" : "open"}
                  hem
                  className="w-full"
                />
              </button>
              {fullBody && portrait && !powerful && <ShowOffButton onClick={tricks.showOff} />}
              {/* On both sides of the small portrait of a scrolled phone, where the buttons below are out of sight. */}
              <FullBodyToggle
                small
                pressed={fullBody}
                onClick={toggleFullBody}
                className="pointer-events-auto absolute top-1/2 right-full mr-4 size-11 -translate-y-1/2 md:hidden @[11rem]:hidden"
              />
              {powerful && (
                <PlayTrickButton
                  onClick={tricks.power}
                  onPrepare={tricks.prepare}
                  className="pointer-events-auto absolute top-1/2 left-full ml-4 size-11 -translate-y-1/2 md:hidden @[11rem]:hidden"
                />
              )}
            </div>
          </div>
          {/* On a phone the background of the portrait covers the first 0.625rem of the gap. */}
          <div className="relative mt-2.5 flex w-full justify-center gap-3 max-[359px]:gap-1.5 max-[359px]:[&>button]:px-2.5">
            {/* In the gap above the buttons, so it moves nothing when it comes and goes. */}
            <p
              role="status"
              className="absolute inset-x-0 bottom-full pb-1.5 text-center text-sm font-medium md:pb-2 md:text-[0.8125rem] md:leading-4"
            >
              {!portrait && !brand && m.ghost_message()}
            </p>
            <UndoButton onUndo={undo} />
            <PortraitDownload portrait={portrait} brand={brand} fullBody={fullBody} />
            {/* On the right, where the thumb is on a phone: it is the button that is pressed again and again. */}
            <Button
              size="lg"
              onClick={() => change(randomPortrait())}
              className="h-11 rounded-2xl border-2 border-ink bg-turquoise font-semibold text-ink shadow-none hover:bg-turquoise-strong focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background active:bg-turquoise-strong max-md:scroll-mt-[calc(var(--mini)+2rem)]"
            >
              <ShuffleIcon aria-hidden />
              {m.studio_shuffle()}
            </Button>
          </div>
          <div className="flex justify-center gap-2 max-[359px]:gap-1.5">
            <FullBodyToggle
              pressed={fullBody}
              onClick={toggleFullBody}
              className="-my-2 max-md:scroll-mt-[calc(var(--mini)+2rem)]"
            />
            {/* Not next to Shuffle, which would move under the finger when the next portrait has no trick. */}
            {powerful && (
              <PlayTrickButton
                onClick={tricks.power}
                onPrepare={tricks.prepare}
                className="-my-2 size-8 max-md:scroll-mt-[calc(var(--mini)+2rem)] md:order-last"
              />
            )}
            {children && <PeopleShortcut onOpen={showFace} narrow={powerful} />}
          </div>
          {siteConfig.repoPublic && (
            <div className="-mt-2 flex justify-center max-md:[&>a]:scroll-mt-[calc(var(--mini)+2rem)]">
              <GithubStarLink />
            </div>
          )}
        </section>

        <div className="relative min-w-0 max-md:contents md:flex md:flex-col md:gap-10">
          {/* Not before the first choice: until then there is no portrait of their own to use. It is in the room
            that the hair of the portrait needs, so the tabs stay level with its background. */}
          {code !== undefined && (
            <div
              className={cn(
                "grid grid-rows-[1fr] md:absolute md:inset-x-0 md:bottom-full md:mb-3",
                // On a phone it makes its own room, slowly, so the options do not jump away.
                !opened &&
                  "transition-[grid-template-rows,margin,opacity] duration-300 ease-out motion-reduce:transition-none starting:opacity-0 max-md:starting:-mb-6 max-md:starting:grid-rows-[0fr]"
              )}
            >
              {/* The padding keeps the focus ring from being cut off. */}
              <div className="-m-1 flex min-h-0 gap-2 overflow-hidden p-1">
                <PortraitIdBar
                  id={shownId}
                  readyMade={readyMade}
                  disabled={!portrait}
                  onCopy={onCopy}
                />
                <PortraitShare
                  id={shownId}
                  readyMade={readyMade}
                  disabled={!portrait}
                  onShare={onShare}
                />
              </div>
            </div>
          )}
          {/* As tall as the fullest tab, Face, so the page below never moves. Measure again after adding a
          part, or options that start a new row. */}
          <Tabs
            ref={tabs}
            value={tab}
            onValueChange={(next: string) => {
              // A tab is dozens of drawings, and the page must not wait for them.
              startTransition(() => {
                setTab(next)
                setView("tab")
              })
              rewind(tabs.current)
            }}
            className="min-h-215 min-w-0 gap-6 min-[361px]:min-h-232 md:max-[53rem]:min-h-206 lg:min-h-245"
          >
            <div className="max-md:sticky max-md:top-[calc(var(--mini)+1rem)] max-md:z-10 max-md:-mx-4 max-md:-my-2 max-md:bg-background max-md:px-4 max-md:py-2">
              <TabsList className="h-11 w-full shrink-0 rounded-2xl p-0">
                {GROUPS.map(({ id, label }) => (
                  <TabsTrigger
                    key={id}
                    value={id}
                    className="h-full rounded-2xl border-2 border-transparent px-1 font-semibold transition-colors hover:text-foreground focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background max-[359px]:px-0.5 max-[359px]:text-[0.8125rem] data-active:border-ink data-active:bg-turquoise data-active:text-ink data-active:shadow-none data-active:hover:text-ink"
                  >
                    {label()}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            {GROUPS.map(({ id, parts }) => (
              <TabsContent
                key={id}
                value={id}
                // A closing panel stays for a few frames; hidden, it does not push the page down.
                className="flex flex-col gap-6 rounded-lg focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background inert:hidden max-md:scroll-mt-[calc(var(--mini)+6rem)] max-md:[&_input]:scroll-mt-[calc(var(--mini)+6rem)]"
              >
                {parts.map((part) => (
                  <PartPicker
                    key={part}
                    part={part}
                    portrait={portrait ?? DEFAULT_PORTRAIT}
                    chosen={portrait !== null}
                    onChange={(next) => {
                      // Back from the ready-made portraits: what is being changed has to be in the picture.
                      setView((now) => (now === "close" ? "tab" : now))
                      change(next)
                    }}
                  />
                ))}
              </TabsContent>
            ))}
          </Tabs>
          {children && (
            <div className="border-t pt-8 md:pt-10" onChange={showFace}>
              {children}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
