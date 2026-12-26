import { fullPose, poseStyles, settle, trickBody } from "@/features/portraits/helpers/pose"
import type { PartStyle } from "@/features/portraits/helpers/pose"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import type { Beat, Trick, TrickFrame } from "@/features/portraits/types/trick.types"

/** What the drawing needs to know. Everything else is written straight to its elements. */
export type TrickShown = { trick: Trick; beat: Beat }

type PlayerOptions = {
  frame: HTMLElement
  /** Asked on every frame, since the visitor can change it during a trick. */
  portrait: () => Portrait
  /** `null` at the end. */
  onShow: (shown: TrickShown | null) => void
}

/** Back to rest before the next trick. */
const SETTLE_TIME = 300
/** After a hidden tab or a long frame, it goes on from where it was. */
const LONGEST_FRAME = 50
const CALM: Beat = { at: 0, expression: "smile" }

/** Where the hair or the hat ends on the 400 grid. */
function measureTop(frame: HTMLElement) {
  const topOf = (selector: string) => {
    const boxes = [...frame.querySelectorAll<SVGGElement>(selector)]
      .filter((drawing) => "getBBox" in drawing)
      .map((drawing) => drawing.getBBox())
      // Short hair has nothing behind the head, and an empty group would be at 0.
      .filter(({ height }) => height > 0)
    return boxes.length > 0 ? Math.min(...boxes.map(({ y }) => y)) - 4 : undefined
  }
  return topOf(".portrait-hat") ?? topOf(".portrait-hair") ?? topOf(".portrait-head") ?? 40
}

const STYLES = ["translate", "rotate", "scale", "opacity"] as const

/** Plays one trick after the other on the character in `frame`, without rendering it again. */
export function createTrickPlayer({ frame, portrait, onShow }: PlayerOptions) {
  let request: number | undefined
  let trick: Trick | undefined
  let beat: Beat | undefined
  let time = 0
  let shown: TrickFrame = {}
  let leaving: { from: TrickFrame; next: Trick } | undefined
  let measured: { portrait: Portrait; top: number } | undefined

  /** Everything a trick has moved. Another tab takes the class names away before the trick ends. */
  const moved = new Set<SVGElement>()

  const write = (element: SVGElement, styles: PartStyle) => {
    moved.add(element)
    for (const name of STYLES) {
      const value = styles[name]
      if (value !== undefined) element.style[name] = value
    }
  }

  const elements = (selector: string) => frame.querySelectorAll<SVGElement>(selector)

  const draw = (next: TrickFrame, body: ReturnType<typeof trickBody>) => {
    shown = next
    for (const [part, styles] of Object.entries(poseStyles(fullPose(next), body)))
      for (const element of elements(`.${part}`)) write(element, styles)
    for (const [name, prop] of Object.entries(next.props ?? {}))
      for (const element of elements(`[data-prop="${name}"]`))
        write(element, {
          translate: `${prop.x.toFixed(2)}px ${(-prop.y).toFixed(2)}px`,
          rotate: `${(prop.turn ?? 0).toFixed(2)}deg`,
          scale: `${(prop.width ?? 1).toFixed(4)} ${(prop.stretch ?? 1).toFixed(4)}`,
          opacity: (prop.opacity ?? 1).toFixed(3)
        })
  }

  const show = (next: Beat) => {
    if (!trick || beat === next) return
    beat = next
    onShow({ trick, beat })
  }

  const stop = () => {
    if (request !== undefined) cancelAnimationFrame(request)
    request = undefined
    trick = undefined
    leaving = undefined
    for (const element of moved) for (const name of STYLES) element.style.removeProperty(name)
    moved.clear()
    onShow(null)
  }

  const begin = (next: Trick) => {
    leaving = undefined
    trick = next
    beat = undefined
    time = 0
  }

  const step = (passed: number) => {
    const now = portrait()
    if (measured?.portrait !== now) measured = { portrait: now, top: measureTop(frame) }
    const body = trickBody(now, measured.top)
    time += passed

    if (leaving && time >= SETTLE_TIME) begin(leaving.next)
    if (leaving) return draw(settle(leaving.from, time / SETTLE_TIME), body)
    if (!trick || time >= trick.duration) return stop()
    // The same face stays the same object, so it is shown once.
    const at = time
    const next =
      trick
        .beats(now)
        .filter((each) => each.at <= at)
        .at(-1) ?? CALM
    if (beat?.at !== next.at || beat.hatOff !== next.hatOff || beat.look !== next.look) show(next)
    draw(trick.frame(time, body), body)
  }

  const run = () => {
    let last = performance.now()
    request = requestAnimationFrame(function tick(now) {
      const passed = Math.min(LONGEST_FRAME, Math.max(0, now - last))
      last = now
      step(passed)
      if (trick) request = requestAnimationFrame(tick)
    })
  }

  return {
    /** Starts a trick, or brings the character back on its feet first when it is in the middle of one. */
    play: (next: Trick) => {
      if (!trick) {
        begin(next)
        run()
      } else if (leaving) leaving.next = next
      else {
        leaving = { from: shown, next }
        time = 0
      }
    },
    stop
  }
}

export type TrickPlayer = ReturnType<typeof createTrickPlayer>
