import { BODY_SCALE } from "@/features/portraits/constants/body.constants"
import { bodySize, dropToGround, feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

export type Frame = {
  /** The part of the 400 grid that fills the svg. */
  viewX: number
  viewY: number
  viewWidth: number
  viewHeight: number
  /** The colored background and its corners. */
  x: number
  y: number
  width: number
  height: number
  radius: number
  /** 1 lets hair, hats and jumps out of the background, 0 cuts the character at its edge. */
  open: number
  /** 0 is a bust and 1 is a full body. */
  body: number
  /** How far down the character stands. The head stays in its place in the window that way. */
  drop: number
}

/**
 * The tallest hair (the bun, 20.5) and this background fill a square of 360 together. Even a bald head
 * (88) clearly rises out of it. PortraitStudio.tsx has the same shares in its classes.
 */
const WIDE = { x: 20, y: 114, width: 360, height: 266, radius: 66, open: 1, body: 0, drop: 0 }

/**
 * On the background of `open` too, from a little further away: the clothes down to their hem, which is
 * the lower edge for every height, so nothing of the legs is in it.
 */
function waistFrame(height: Portrait["height"]): Frame {
  const y = 106
  const hem = feetLine(height) + (bodySize({ height, build: "average" }).hip - 1) * BODY_SCALE
  const scale = (hem - y) / WIDE.height
  const width = WIDE.width * scale
  const x = 200 - width / 2
  return {
    ...{ viewX: x, viewY: y, viewWidth: width, viewHeight: hem - y },
    ...{ x, y, width, height: hem - y, radius: WIDE.radius * scale },
    ...{ open: 1, body: 1, drop: 0 }
  }
}

export const FRAMES = {
  closed: {
    ...{ viewX: 20, viewY: 14, viewWidth: 360, viewHeight: 360 },
    ...{ x: 20, y: 14, width: 360, height: 360, radius: 80, open: 0, body: 0, drop: 0 }
  },
  // The background alone fills the svg. Leave 94 / 360 of its width above it for the tallest hair.
  open: { viewX: 20, viewY: 114, viewWidth: 360, viewHeight: 266, ...WIDE },
  // The hair is inside the svg as well, so nothing around it has to make room.
  popOut: { viewX: 20, viewY: 20, viewWidth: 360, viewHeight: 360, ...WIDE },
  // It needs a full body, see `waistFrame`.
  waist: waistFrame("medium")
} satisfies Record<string, Frame>

/** From above the tallest hair of the tallest character down to the ground. */
export const FULL_BODY_FRAME: Frame = {
  ...{ viewX: 20, viewY: 14, viewWidth: 360, viewHeight: 600 },
  ...{ x: 20, y: 14, width: 360, height: 600, radius: 60, open: 0, body: 1, drop: 0 }
}

/**
 * On the background of `open`, which is as large on the page as before: 1.749 times as much of the
 * grid fits into it, and the ground is a little above its lower edge.
 */
const STAGE = (() => {
  const viewWidth = 629.5
  const viewHeight = (viewWidth * FRAMES.open.viewHeight) / FRAMES.open.viewWidth
  const viewX = 200 - viewWidth / 2
  const viewY = 614 - viewHeight * 0.965
  const ground = { x: viewX, y: viewY, width: viewWidth, height: viewHeight, radius: 115.4 }
  return { viewX, viewY, viewWidth, viewHeight, ...ground, open: 1, body: 1 }
})()

const SQUARE = STAGE.viewWidth

/** The stage in the square of a bust, which keeps its size on the page: for a power, see Portre.tsx. */
const SQUARES = {
  closed: {
    ...{ ...STAGE, viewY: 614 - SQUARE * 0.965, viewHeight: SQUARE, open: 0 },
    ...{ y: 614 - SQUARE * 0.965, height: SQUARE, radius: SQUARE * (80 / 360) }
  },
  // As much room above the background as `popOut` has for a bust.
  popOut: { ...STAGE, viewY: STAGE.viewY + STAGE.viewHeight - SQUARE, viewHeight: SQUARE }
}

/** The same part of the character in the square of a bust. */
function halfFrames(height: Portrait["height"]) {
  const waist = waistFrame(height)
  const { viewWidth: side, viewY, viewHeight } = waist
  const top = viewY + viewHeight - side
  const square = { ...waist, viewY: top, viewHeight: side }
  const closed: Frame = { ...square, y: top, height: side, radius: side * (80 / 360), open: 0 }
  return { closedHalf: closed, popOutHalf: square }
}

/** The ground is the same for every height, and a short one stands further down in the frame. */
const bodyFrames = (height: Portrait["height"]) => {
  const drop = dropToGround(height)
  // At the forehead of each height, so the same part of every head rises out.
  const y = 150 + drop
  const closed: Frame = { ...FULL_BODY_FRAME, drop }
  return {
    closed,
    popOut: { ...closed, y, height: 614 - y, open: 1 },
    open: { ...STAGE, drop },
    closedSquare: { ...SQUARES.closed, drop },
    popOutSquare: { ...SQUARES.popOut, drop },
    waist: waistFrame(height),
    ...halfFrames(height)
  }
}

export const FULL_BODY_FRAMES = {
  short: bodyFrames("short"),
  medium: bodyFrames("medium"),
  tall: bodyFrames("tall")
} satisfies Record<Portrait["height"], unknown>

/** How long it takes from one frame to another. The size around it changes as long, in Portre.tsx and portre.css. */
export const FRAME_TIME = 520
