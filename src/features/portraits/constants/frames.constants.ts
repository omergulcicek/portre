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
}

/**
 * The tallest hair (the bun, 20.5) and this background fill a square of 360 together. Even a bald head
 * (88) clearly rises out of it. PortraitStudio.tsx has the same shares in its classes.
 */
const WIDE = { x: 20, y: 114, width: 360, height: 266, radius: 66, open: 1 }

export const FRAMES = {
  closed: {
    ...{ viewX: 20, viewY: 14, viewWidth: 360, viewHeight: 360 },
    ...{ x: 20, y: 14, width: 360, height: 360, radius: 80, open: 0 }
  },
  // The background alone fills the svg. Leave 94 / 360 of its width above it for the tallest hair.
  open: { viewX: 20, viewY: 114, viewWidth: 360, viewHeight: 266, ...WIDE },
  // The hair is inside the svg as well, so nothing around it has to make room.
  popOut: { viewX: 20, viewY: 20, viewWidth: 360, viewHeight: 360, ...WIDE }
} satisfies Record<string, Frame>
