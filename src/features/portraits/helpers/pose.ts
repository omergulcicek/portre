import { BODY_SCALE, SHOULDER_LINE } from "@/features/portraits/constants/body.constants"
import { bodySize, feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import type { Point, Pose, TrickBody, TrickFrame } from "@/features/portraits/types/trick.types"

export const AT_REST: Pose = {
  x: 0,
  up: 0,
  turn: 0,
  pivot: 0.45,
  stretch: 1,
  width: 1,
  legLeft: 0,
  legRight: 0,
  liftLeft: 0,
  liftRight: 0,
  planted: 0,
  armLeft: 0,
  armRight: 0,
  foldRight: 0,
  heldLeft: 0,
  heldRight: 0,
  empty: 0,
  pulled: 0,
  glassesDown: 0,
  headTurn: 0,
  headUp: 0,
  hatUp: 0,
  hatTurn: 0,
  zoom: 1
}

/** How one element moves, on top of whatever else moves it. */
export type PartStyle = { translate: string; rotate: string; scale: string; opacity?: string }

const radians = (degrees: number) => (degrees * Math.PI) / 180

/** Clockwise, like in CSS, with y down. */
function rotated({ x, y }: Point, degrees: number): Point {
  const angle = radians(degrees)
  return {
    x: x * Math.cos(angle) - y * Math.sin(angle),
    y: x * Math.sin(angle) + y * Math.cos(angle)
  }
}

/** `top` is where the hair or the hat ends on the 400 grid. */
export function trickBody(portrait: Portrait, top: number): TrickBody {
  const { half, hip, arm } = bodySize(portrait)
  return {
    portrait,
    height: feetLine(portrait.height) - Math.min(top, SHOULDER_LINE - 150),
    leg: -hip * BODY_SCALE,
    half: half * BODY_SCALE,
    shoulder: { x: arm.x * BODY_SCALE, y: -arm.y * BODY_SCALE },
    arm: arm.length * BODY_SCALE
  }
}

/** How high the stage goes, with the room for the hair above it. */
const STAGE_HEIGHT = 600

/** The zoom that keeps something this high above the ground on the stage. */
export const zoomFor = (height: number) => Math.min(1, STAGE_HEIGHT / height)

const isSkirt = ({ portrait }: TrickBody) =>
  (portrait.bottoms === "skirt" || portrait.bottoms === "longSkirt") &&
  !(portrait.clothes === "overalls" && portrait.headwear !== "hood")

/** A leg in a long skirt can not go far. */
function stride(body: TrickBody) {
  if (!isSkirt(body)) return 1
  return body.portrait.bottoms === "longSkirt" ? 0.4 : 0.8
}

/** Where a trouser leg ends on the shoe, in units of the body. */
const ANKLE = 4.4

type Side = "left" | "right"

function legOf(pose: Pose, body: TrickBody, side: Side) {
  const angle = (side === "left" ? pose.legLeft : pose.legRight) * stride(body)
  const length = 1 - (side === "left" ? pose.liftLeft : pose.liftRight)
  const tilt = radians(Math.abs(angle))
  // The inner corner of a tilted shoe is the lowest one.
  const reach = body.leg * length * Math.cos(tilt) + (body.half / 2) * Math.sin(tilt)
  return { angle, length, reach }
}

/** How far bent or spread legs bring the body down, so that one foot is always on the ground. */
function sunk(pose: Pose, body: TrickBody) {
  return body.leg - Math.max(legOf(pose, body, "left").reach, legOf(pose, body, "right").reach)
}

/** From a place on the standing character, y up, to where it is in this pose. */
function toStage(point: Point, pose: Pose, body: TrickBody): Point {
  const middle = pose.pivot * body.height
  const wide = pose.width * (1 + (1 - pose.stretch) * 0.6)
  const turned = rotated({ x: point.x * wide, y: middle - point.y * pose.stretch }, pose.turn)
  return { x: pose.x + turned.x, y: middle - turned.y + pose.up - sunk(pose, body) }
}

/** The middle of a hand, for something it holds. */
export function handAt(frame: Partial<Pose>, body: TrickBody, side: Side): Point {
  const pose = { ...AT_REST, ...frame }
  const raised = side === "left" ? pose.armLeft : pose.armRight
  const length = side === "left" ? 1 : 1 - pose.foldRight
  const hand = rotated({ x: 2 * BODY_SCALE, y: body.arm * length }, -raised)
  const sign = side === "left" ? -1 : 1
  return toStage({ x: sign * (body.shoulder.x + hand.x), y: body.shoulder.y - hand.y }, pose, body)
}

/** The top of a shoe. */
export function footAt(frame: Partial<Pose>, body: TrickBody, side: Side): Point {
  const pose = { ...AT_REST, ...frame }
  const { angle, length } = legOf(pose, body, side)
  const foot = rotated({ x: 0, y: (body.leg - 34) * length }, -angle)
  const sign = side === "left" ? -1 : 1
  return toStage({ x: sign * (body.half / 2 + foot.x), y: body.leg - foot.y }, pose, body)
}

const style = (x: number, y: number, turn: number, width = 1, height = 1): PartStyle => ({
  translate: `${x.toFixed(2)}px ${y.toFixed(2)}px`,
  rotate: `${turn.toFixed(2)}deg`,
  scale: `${width.toFixed(4)} ${height.toFixed(4)}`
})

/** Turns and scales around a point of an element whose own origin is at 0,0. */
function around(at: Point, turn: number, width: number, height: number, x = 0, y = 0) {
  const moved = rotated({ x: at.x * width, y: at.y * height }, turn)
  return style(at.x - moved.x + x, at.y - moved.y + y, turn, width, height)
}

/**
 * An arm on its way up comes in front of the hair at once. Half there, it would shine through itself.
 * One that turns a little inwards stays behind the body, and one that reaches across is in front of it.
 */
const raised = (angle: number): PartStyle => ({
  ...style(0, 0, 0),
  opacity: angle > 4 || angle < -20 ? "1" : "0"
})

/** The styles of every part by its class name. All of them are at rest in `AT_REST`. */
export function poseStyles(pose: Pose, body: TrickBody): Record<string, PartStyle> {
  const wide = 1 + (1 - pose.stretch) * 0.6
  const feet = toStage({ x: 0, y: 0 }, pose, body)
  const hip = body.leg / BODY_SCALE
  const leg = (side: Side) => {
    const { angle, length } = legOf(pose, body, side)
    const sign = side === "left" ? -1 : 1
    return around({ x: (sign * body.half) / 2 / BODY_SCALE, y: -hip }, -sign * angle, 1, length)
  }
  // The left one is drawn as a mirror image.
  const shoe = (side: Side) => {
    const { angle, length } = legOf(pose, body, side)
    const sign = side === "left" ? -1 : 1
    // The leg stretches the shoe as well, which would tilt it again.
    const slope = Math.tan(radians(angle - sign * pose.turn))
    const turn = (Math.atan(slope / length) * 180 * pose.planted) / Math.PI
    return around(
      { x: body.half / 2 / BODY_SCALE, y: -ANKLE },
      turn,
      1,
      1 + (1 / length - 1) * pose.planted
    )
  }
  const longest = Math.max(1 - pose.liftLeft, 1 - pose.liftRight)
  const spread = Math.max(0, pose.legLeft + pose.legRight) * stride(body)

  return {
    "portrait-scene": style(0, 0, 0, pose.zoom, pose.zoom),
    "portrait-character": style(feet.x, -feet.y, pose.turn, pose.width * wide, pose.stretch),
    "portrait-leg-left": leg("left"),
    "portrait-leg-right": leg("right"),
    "portrait-shoe-left": shoe("left"),
    "portrait-shoe-right": shoe("right"),
    // It hangs from the hip, and gives way to the knees.
    "portrait-skirt": around(
      { x: 0, y: -hip },
      ((pose.legLeft - pose.legRight) / 2) * stride(body) * 0.3,
      1 + (1 - longest) * 0.4 + spread / 160,
      longest
    ),
    // They are drawn on their own side, so the same turn raises both.
    "portrait-arm-left": style(0, 0, -pose.armLeft),
    "portrait-arm-right": style(0, 0, -pose.armRight, 1, 1 - pose.foldRight),
    "portrait-held-left": { ...style(0, 0, -pose.heldLeft), opacity: (1 - pose.empty).toFixed(3) },
    "portrait-held-right": {
      ...style(0, 0, -pose.heldRight),
      opacity: (1 - pose.empty).toFixed(3)
    },
    "portrait-string": { ...style(0, 0, 0), opacity: (1 - pose.pulled).toFixed(3) },
    "portrait-raised-left": raised(pose.armLeft),
    "portrait-raised-right": raised(pose.armRight),
    "portrait-head": style(0, -pose.headUp, pose.headTurn),
    "portrait-glasses": style(0, pose.glassesDown, 0),
    "portrait-hat": around({ x: 200, y: 100 }, pose.hatTurn, 1, 1, 0, -pose.hatUp)
  }
}

/** Everything a frame says, and the rest of the character at rest. */
export function fullPose({ props: _, ...pose }: TrickFrame): Pose {
  return { ...AT_REST, ...pose }
}

/** Back to rest from any pose, and what it held fades out. */
export function settle(from: TrickFrame, progress: number): TrickFrame {
  const eased = progress * progress * (3 - 2 * progress)
  const start = fullPose(from)
  const mixed = Object.fromEntries(
    Object.entries(AT_REST).map(([key, rest]) => {
      const value = start[key as keyof Pose]
      return [key, value + (rest - value) * eased]
    })
  )
  // Around the same point all the way, or the turn would wander off.
  mixed.pivot = start.pivot
  const props = Object.fromEntries(
    Object.entries(from.props ?? {}).map(([name, prop]) => [
      name,
      { ...prop, opacity: (prop.opacity ?? 1) * Math.max(0, 1 - progress * 2) }
    ])
  )
  return { ...mixed, props }
}
