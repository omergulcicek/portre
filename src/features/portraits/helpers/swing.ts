/** One hanging earring. The angle is in degrees and the speed in degrees per second. */
export type Swing = { angle: number; speed: number }

export const AT_REST: Swing = { angle: 0, speed: 0 }

/** Dies out in about a second. */
const DAMPING = 7
const PUSH = 230
/** Clicking on and on keeps it going, but never further out than this. */
const WIDEST = 20
/** Roughly the speed in the middle, per degree at the turn, of two swings a second. */
const SPEED_PER_DEGREE = 12.6
const LONGEST_STEP = 1 / 120

/** The head sways this many times a second while it is dizzy, see `portrait-sway`. */
const DIZZY_TURNS = 1 / 1.1
const DIZZY_FORCE = 900

/**
 * A click adds to the movement there is, in its own direction, so it never starts over. At rest,
 * `side` decides: when the head leans to the left (below 0), whatever hangs from it stays behind.
 */
export function push({ angle, speed }: Swing, side = 0): Swing {
  const direction = (speed || side) < 0 ? -1 : 1
  const limit = SPEED_PER_DEGREE * Math.sqrt(Math.max(0, WIDEST ** 2 - angle ** 2))
  const faster = Math.min(limit, Math.abs(speed) + PUSH)
  return { angle, speed: direction * Math.max(Math.abs(speed), faster) }
}

/** Where a pendulum is `time` seconds later. `dizzyFor` is how long the head has been swaying. */
export function swingOn(
  swing: Swing,
  time: number,
  swingsPerSecond: number,
  dizzyFor?: number
): Swing {
  const steps = Math.ceil(time / LONGEST_STEP)
  const step = time / steps
  const stiffness = (2 * Math.PI * swingsPerSecond) ** 2
  let { angle, speed } = swing

  for (let index = 0; index < steps; index++) {
    const force =
      dizzyFor === undefined
        ? 0
        : DIZZY_FORCE * Math.sin(2 * Math.PI * DIZZY_TURNS * (dizzyFor + index * step))
    speed += (force - stiffness * angle - DAMPING * speed) * step
    angle += speed * step
  }
  return { angle, speed }
}

export function isAtRest({ angle, speed }: Swing) {
  return Math.abs(angle) < 0.15 && Math.abs(speed) < 2
}
