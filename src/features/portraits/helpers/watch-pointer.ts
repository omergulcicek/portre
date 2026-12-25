type Point = { x: number; y: number }

type Follower = {
  svg: SVGSVGElement
  /** Where it looks now, on its way to where it wants to look. */
  now: Point
  goal: Point
  /** What is written on the drawing, to leave out moves nobody would see. */
  written: Point
  step: number
}

/** How far the pupils go from the middle, in units of the drawing. */
const REACH = 7

/** The width of the drawing in its own units. */
const DRAWING = 400

/** Pupils move in steps of a quarter pixel; a small avatar has only a few of them. */
const STEP = 0.25

/** The pupils cover most of the way in this many milliseconds. */
const EASE = 40

const followers = new Set<Follower>()
let pointer: Point = { x: 0, y: 0 }
let moved = false
let frame = 0
let lastTime = 0

/** Where a portrait looks when its middle is this far from the pointer. */
export function gazeTo({ x, y }: Point, width: number): Point {
  const distance = Math.hypot(x, y)
  if (distance === 0) return { x: 0, y: 0 }
  // Close to the face the eyes move less, so they do not jump when the pointer crosses it.
  const pull = (REACH * Math.min(1, distance / (width / 2))) / distance
  return { x: x * pull, y: y * pull }
}

function measure(follower: Follower) {
  const box = follower.svg.getBoundingClientRect()
  if (box.width === 0) return
  const x = pointer.x - (box.left + box.width / 2)
  // A full body has its face near the top.
  const y = pointer.y - (box.top + Math.min(box.height / 2, box.width * 0.6))
  follower.goal = gazeTo({ x, y }, box.width)
  follower.step = (STEP * DRAWING) / box.width
}

/** Moves the pupils a little closer to their goal. True while there is some way left. */
function approach(follower: Follower, part: number) {
  const { svg, now, goal, written, step } = follower
  const left = Math.hypot(goal.x - now.x, goal.y - now.y)
  follower.now =
    left < step / 2
      ? goal
      : { x: now.x + (goal.x - now.x) * part, y: now.y + (goal.y - now.y) * part }
  const x = Math.round(follower.now.x / step) * step
  const y = Math.round(follower.now.y / step) * step
  if (x !== written.x || y !== written.y) {
    follower.written = { x, y }
    svg.style.setProperty("--gaze-x", `${x}px`)
    svg.style.setProperty("--gaze-y", `${y}px`)
  }
  return follower.now !== goal
}

/**
 * One loop for every portrait on the page. The easing is here and not in a CSS transition: hundreds
 * of transitions at once stop the browser from drawing in time.
 */
function look(time: number) {
  // Measure them all first and write after that: a write between two measures makes the browser
  // lay out the page again for every single portrait.
  if (moved) followers.forEach(measure)
  moved = false
  const part = 1 - Math.exp(-Math.min(time - lastTime, 100) / EASE)
  lastTime = time
  let onTheWay = false
  for (const follower of followers) onTheWay = approach(follower, part) || onTheWay
  frame = onTheWay ? requestAnimationFrame(look) : 0
}

function onMove(event: PointerEvent) {
  pointer = { x: event.clientX, y: event.clientY }
  // A mouse can report many moves per frame, and only the last one is seen.
  moved = true
  if (frame !== 0) return
  // One frame back, so the first step is not lost.
  lastTime = performance.now() - 16
  frame = requestAnimationFrame(look)
}

/** Points the pupils at the pointer until the returned function is called. One listener serves the page. */
export function watchPointer(svg: SVGSVGElement) {
  const middle = { x: 0, y: 0 }
  const follower: Follower = { svg, now: middle, goal: middle, written: middle, step: 1 }
  if (followers.size === 0) window.addEventListener("pointermove", onMove, { passive: true })
  followers.add(follower)

  return () => {
    followers.delete(follower)
    svg.style.removeProperty("--gaze-x")
    svg.style.removeProperty("--gaze-y")
    if (followers.size > 0) return
    window.removeEventListener("pointermove", onMove)
    cancelAnimationFrame(frame)
    frame = 0
  }
}
