import type { ReactNode } from "react"

import type { ExpressionName, LookName, Portrait } from "@/features/portraits/types/portrait.types"

export type CommonTrick = "balloon" | "ball" | "magic" | "halay" | "royal"

/** Each of them belongs to one ready-made portrait. */
export type SignatureTrick =
  | "tongueOut"
  | "highVoltage"
  | "lensGlow"
  | "longLashes"
  | "encore"
  | "aria"
  | "smoothLean"
  | "ringSign"
  | "whiteLight"
  | "archery"
  | "swordplay"
  | "warCry"
  | "radiance"
  | "snitch"
  | "feather"
  | "backfire"
  | "fireworks"
  | "thunder"
  | "swagger"
  | "crossfire"
  | "chaosMagic"
  | "flight"
  | "mandalas"
  | "illusion"
  | "roseScent"
  | "painting"
  | "brushwork"
  | "cubism"

export type TrickName = CommonTrick | SignatureTrick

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
  /** 1 keeps the shoes flat on the ground while everything else turns. */
  planted: number
  armLeft: number
  armRight: number
  /** How much shorter the right arm looks while its elbow points to the front, from 0 to 1. */
  foldRight: number
  /** What it holds, around the hand. */
  heldLeft: number
  heldRight: number
  /** 1 when that is out of the hand, and a prop takes its place. */
  empty: number
  /** 1 when the string of a bow is pulled, and a prop takes its place. */
  pulled: number
  /** How far the glasses slide down the nose. */
  glassesDown: number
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
  /** On the body, in front of everything it wears. */
  onBody?: (portrait: Portrait) => ReactNode
  /** Over the clothes, but behind the head. */
  overBody?: (portrait: Portrait) => ReactNode
}
