import type { ReactNode } from "react"

import type { ExpressionName, LookName, Portrait } from "@/features/portraits/types/portrait.types"

export type TrickName = "balloon" | "ball" | "magic" | "halay" | "royal"

/** The measures of a character in units of the 400 grid. */
export type TrickBody = {
  portrait: Portrait
  /** From the ground to the top of the hair or the hat. */
  height: number
  /** From the ground to the hip. */
  leg: number
  /** Half of the width of the body. */
  half: number
  /** The right shoulder joint, from the middle and from the ground. */
  shoulder: Point
  arm: number
}

/** `x` goes to the right, `y` up from the ground. */
export type Point = { x: number; y: number }

/** Where a character is. All angles are in degrees, and both sides turn away from the body. */
export type Pose = {
  x: number
  /** How far the feet are above the ground. Bent and spread legs bring the body down on their own. */
  up: number
  turn: number
  /** The point it turns around, from the feet at 0 to the top at 1. */
  pivot: number
  /** The height of everything: below 1 it is squashed, and gets wider. */
  stretch: number
  /** The width of everything. */
  width: number
  legLeft: number
  legRight: number
  /** How much of a leg is pulled up, from 0 to 1. */
  liftLeft: number
  liftRight: number
  armLeft: number
  armRight: number
  headTurn: number
  headUp: number
  hatUp: number
  hatTurn: number
  /** Everything on the stage gets smaller below 1, so that what goes high up stays in sight. */
  zoom: number
}

export type PropPose = Point & { turn?: number; width?: number; stretch?: number; opacity?: number }

/** What is drawn next to the character moves by its name, see `data-prop`. */
export type TrickFrame = Partial<Pose> & { props?: Record<string, PropPose> }

/** The face from this moment on. */
export type Beat = {
  at: number
  expression: ExpressionName
  look?: LookName
  /** The hat floats above the hair instead of pressing it down. */
  hatOff?: boolean
}

export type Trick = {
  /** In milliseconds. The first and the last frame are the character at rest. */
  duration: number
  frame: (time: number, body: TrickBody) => TrickFrame
  beats: (portrait: Portrait) => readonly Beat[]
  /** Props in front of the character, behind it, and between the hair and the hat. */
  front?: (portrait: Portrait) => ReactNode
  behind?: (portrait: Portrait) => ReactNode
  onHead?: (portrait: Portrait) => ReactNode
}
