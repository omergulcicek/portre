import type { ExpressionName, LookName, Portrait } from "@/features/portraits/types/portrait.types"

/**
 * A face described only by numbers, so any expression can glide into any other.
 * Brows are heights on the 400 grid. Eyes are relative to the eye center: when `eyeUpper` and
 * `eyeLower` meet, the eye is closed and its outline becomes a single curve.
 */
export type Expression = {
  leftBrowOuter: number
  leftBrowMiddle: number
  leftBrowInner: number
  rightBrowInner: number
  rightBrowMiddle: number
  rightBrowOuter: number
  eyeCorner: number
  eyeUpper: number
  eyeLower: number
  eyeSize: number
  /** 1 closes the right eye on its own. */
  wink: number
  /** Both eyes move up, to look over something. */
  eyesUp: number
  irisX: number
  irisY: number
  /** Moves both pupils towards the nose. */
  irisCross: number
  /** 1 lets the pupils follow the pointer, 0 keeps them where the face looks. */
  gaze: number
  mouthX: number
  mouthWidth: number
  mouthLeft: number
  mouthRight: number
  /** 1 keeps the sides round like an "o", lower values stretch them into a smile. */
  mouthRoundness: number
  mouthUpper: number
  mouthLower: number
  tongue: number
  /** How far the upper teeth come down: 0 hides them, 1 fills the mouth. */
  teeth: number
  /** Lifts one half of the mouth and lowers the other, so the line turns into a wave. */
  mouthWave: number
  /** 1 turns the pupils into spirals and lets the head sway. */
  dizzy: number
  /** 1 fills the cheeks with air. */
  cheeks: number
  /** 1 lets the head move to the music. */
  groove: number
}

type Mouth = Pick<
  Expression,
  | "mouthX"
  | "mouthWidth"
  | "mouthLeft"
  | "mouthRight"
  | "mouthRoundness"
  | "mouthUpper"
  | "mouthLower"
  | "tongue"
  | "teeth"
  | "mouthWave"
>

export const CALM_MOUTH: Mouth = {
  mouthX: 200,
  mouthWidth: 20,
  mouthLeft: 245,
  mouthRight: 245,
  mouthRoundness: 0.6,
  mouthUpper: 257,
  mouthLower: 257,
  tongue: 0,
  teeth: 0,
  mouthWave: 0
}

/** The mouth at rest. Every reaction has one of its own, and glides back to this. */
export const MOUTHS: Record<Portrait["mouth"], Mouth> = {
  smile: CALM_MOUTH,
  flat: {
    ...CALM_MOUTH,
    mouthWidth: 17,
    mouthLeft: 253,
    mouthRight: 253,
    mouthUpper: 253,
    mouthLower: 253
  },
  smirk: {
    ...CALM_MOUTH,
    mouthX: 204,
    mouthLeft: 254,
    mouthRight: 245,
    mouthRoundness: 0.45,
    mouthUpper: 260,
    mouthLower: 260
  },
  grin: {
    ...CALM_MOUTH,
    mouthWidth: 26,
    mouthLeft: 242,
    mouthRight: 242,
    mouthUpper: 246,
    mouthLower: 271,
    teeth: 1
  }
}

export const CALM: Expression = {
  leftBrowOuter: 164,
  leftBrowMiddle: 154,
  leftBrowInner: 161,
  rightBrowInner: 161,
  rightBrowMiddle: 154,
  rightBrowOuter: 164,
  eyeCorner: 0,
  eyeUpper: -27,
  eyeLower: 27,
  eyeSize: 1,
  wink: 0,
  eyesUp: 0,
  irisX: 0,
  irisY: 0,
  irisCross: 0,
  gaze: 1,
  ...CALM_MOUTH,
  dizzy: 0,
  cheeks: 0,
  groove: 0
}

const SMILE: Expression = {
  ...CALM,
  leftBrowOuter: 161,
  leftBrowMiddle: 149,
  leftBrowInner: 158,
  rightBrowInner: 158,
  rightBrowMiddle: 149,
  rightBrowOuter: 161,
  eyeCorner: 2,
  eyeLower: 17,
  mouthWidth: 25,
  mouthLeft: 243,
  mouthRight: 243,
  mouthUpper: 249,
  mouthLower: 270,
  tongue: 0.6
}

const SURPRISED: Expression = {
  ...CALM,
  leftBrowOuter: 152,
  leftBrowMiddle: 138,
  leftBrowInner: 149,
  rightBrowInner: 149,
  rightBrowMiddle: 138,
  rightBrowOuter: 152,
  eyeSize: 1.14,
  mouthWidth: 10,
  mouthLeft: 254,
  mouthRight: 254,
  mouthRoundness: 1,
  mouthUpper: 237,
  mouthLower: 271
}

export const EXPRESSIONS: Record<ExpressionName, Expression> = {
  calm: CALM,
  // The calm face of the ghost: worried brows and a glance to the side, even while it looks around.
  sheepish: {
    ...CALM,
    leftBrowOuter: 167,
    leftBrowMiddle: 157,
    leftBrowInner: 152,
    rightBrowInner: 152,
    rightBrowMiddle: 157,
    rightBrowOuter: 167,
    irisX: -5,
    irisY: 3,
    gaze: 1.2,
    mouthWidth: 15,
    mouthLeft: 250,
    mouthRight: 249,
    mouthRoundness: 0.3,
    mouthUpper: 250,
    mouthLower: 250,
    mouthWave: 17
  },
  // The eyes stay open, so the face keeps looking at the pointer.
  smile: SMILE,
  wink: {
    ...CALM,
    rightBrowInner: 164,
    rightBrowMiddle: 160,
    rightBrowOuter: 167,
    wink: 1,
    mouthX: 203,
    mouthWidth: 24,
    mouthLeft: 246,
    mouthRight: 240,
    mouthUpper: 252,
    mouthLower: 268,
    tongue: 0.5
  },
  happy: {
    ...CALM,
    leftBrowOuter: 160,
    leftBrowMiddle: 147,
    leftBrowInner: 157,
    rightBrowInner: 157,
    rightBrowMiddle: 147,
    rightBrowOuter: 160,
    eyeCorner: 6,
    eyeUpper: -16,
    eyeLower: -16,
    mouthWidth: 27,
    mouthLeft: 240,
    mouthRight: 240,
    mouthUpper: 246,
    mouthLower: 277,
    tongue: 1
  },
  surprised: SURPRISED,
  dizzy: {
    ...CALM,
    leftBrowOuter: 160,
    leftBrowMiddle: 146,
    leftBrowInner: 152,
    rightBrowInner: 166,
    rightBrowMiddle: 158,
    rightBrowOuter: 161,
    eyeSize: 1.08,
    mouthX: 201,
    mouthWidth: 23,
    mouthLeft: 254,
    mouthRight: 251,
    mouthRoundness: 0.25,
    mouthUpper: 253,
    mouthLower: 253,
    mouthWave: 24,
    dizzy: 1
  },
  curious: {
    ...CALM,
    leftBrowOuter: 159,
    leftBrowMiddle: 146,
    leftBrowInner: 155,
    rightBrowInner: 155,
    rightBrowMiddle: 146,
    rightBrowOuter: 159
  },
  // The mouth closes around a gum bubble, see bubble.ts, and the eyes watch it grow.
  puffed: {
    ...CALM,
    leftBrowOuter: 160,
    leftBrowMiddle: 148,
    leftBrowInner: 157,
    rightBrowInner: 157,
    rightBrowMiddle: 148,
    rightBrowOuter: 160,
    irisY: 10,
    irisCross: 4,
    gaze: 0,
    mouthWidth: 9,
    mouthLeft: 250,
    mouthRight: 250,
    mouthRoundness: 1,
    mouthUpper: 242,
    mouthLower: 256,
    cheeks: 0.45
  },
  startled: { ...SURPRISED, gaze: 0 },
  blinking: { ...SURPRISED, eyeCorner: 2, eyeUpper: 10, eyeLower: 10, gaze: 0 },
  groove: { ...SMILE, groove: 1 },
  blissful: {
    ...SMILE,
    eyeCorner: -1,
    eyeUpper: 14,
    eyeLower: 14,
    mouthUpper: 260,
    mouthLower: 260,
    tongue: 0,
    groove: 1
  },
  // The tongue itself is a prop, see trick-tongue. The upper lip hides under a mustache.
  tongueOut: {
    ...SURPRISED,
    leftBrowOuter: 150,
    leftBrowMiddle: 134,
    leftBrowInner: 146,
    rightBrowInner: 146,
    rightBrowMiddle: 134,
    rightBrowOuter: 150,
    eyeSize: 1.18,
    gaze: 0,
    mouthWidth: 28,
    mouthLeft: 245,
    mouthRight: 245,
    mouthRoundness: 0.8,
    mouthUpper: 240,
    mouthLower: 273
  },
  // The brows go up in the middle, and the open mouth trembles down at its corners.
  frightened: {
    ...SURPRISED,
    leftBrowOuter: 158,
    leftBrowMiddle: 143,
    leftBrowInner: 134,
    rightBrowInner: 134,
    rightBrowMiddle: 143,
    rightBrowOuter: 158,
    eyeSize: 1.24,
    irisCross: 3,
    gaze: 0,
    mouthWidth: 19,
    mouthLeft: 262,
    mouthRight: 262,
    mouthRoundness: 0.8,
    mouthUpper: 238,
    mouthLower: 272,
    teeth: 0.3
  },
  // The eyes stay above the lowered frame, and the mouth fits between the lenses.
  overGlasses: {
    ...SMILE,
    leftBrowOuter: 149,
    leftBrowMiddle: 135,
    leftBrowInner: 146,
    rightBrowInner: 146,
    rightBrowMiddle: 135,
    rightBrowOuter: 149,
    eyeCorner: -3,
    eyeUpper: -27,
    eyeLower: 8,
    eyesUp: 11,
    irisY: -8,
    gaze: 0,
    mouthWidth: 15,
    mouthLeft: 256,
    mouthRight: 254,
    mouthUpper: 267,
    mouthLower: 267,
    tongue: 0
  },
  overGlassesWink: {
    ...SMILE,
    leftBrowOuter: 149,
    leftBrowMiddle: 135,
    leftBrowInner: 146,
    rightBrowInner: 152,
    rightBrowMiddle: 146,
    rightBrowOuter: 154,
    eyeCorner: -3,
    eyeUpper: -27,
    eyeLower: 8,
    eyesUp: 11,
    irisY: -8,
    gaze: 0,
    wink: 1,
    mouthWidth: 15,
    mouthLeft: 256,
    mouthRight: 254,
    mouthUpper: 267,
    mouthLower: 267,
    tongue: 0
  },
  // Heavy lids, and closed ones: they glide into each other for a slow blink.
  languid: {
    ...CALM,
    leftBrowOuter: 163,
    leftBrowMiddle: 150,
    leftBrowInner: 157,
    rightBrowInner: 157,
    rightBrowMiddle: 150,
    rightBrowOuter: 163,
    eyeUpper: -10,
    eyeLower: 25,
    gaze: 0,
    mouthWidth: 18,
    mouthLeft: 247,
    mouthRight: 246
  },
  languidClosed: {
    ...CALM,
    leftBrowOuter: 164,
    leftBrowMiddle: 152,
    leftBrowInner: 158,
    rightBrowInner: 158,
    rightBrowMiddle: 152,
    rightBrowOuter: 164,
    eyeUpper: 14,
    eyeLower: 14,
    gaze: 0,
    mouthWidth: 18,
    mouthLeft: 247,
    mouthRight: 246
  },
  confident: {
    ...CALM,
    leftBrowMiddle: 153,
    rightBrowInner: 157,
    rightBrowMiddle: 145,
    rightBrowOuter: 161,
    eyeUpper: -22,
    eyeLower: 19,
    gaze: 0,
    mouthX: 204,
    mouthWidth: 25,
    mouthLeft: 252,
    mouthRight: 240,
    mouthRoundness: 0.5,
    mouthUpper: 262,
    mouthLower: 262
  },
  angry: {
    ...CALM,
    leftBrowOuter: 156,
    leftBrowMiddle: 158,
    leftBrowInner: 173,
    rightBrowInner: 173,
    rightBrowMiddle: 158,
    rightBrowOuter: 156,
    eyeUpper: -12,
    gaze: 0,
    mouthWidth: 18,
    mouthLeft: 258,
    mouthRight: 258,
    mouthUpper: 249,
    mouthLower: 249
  },
  roaring: {
    ...CALM,
    leftBrowOuter: 158,
    leftBrowMiddle: 157,
    leftBrowInner: 171,
    rightBrowInner: 171,
    rightBrowMiddle: 157,
    rightBrowOuter: 158,
    eyeUpper: -20,
    gaze: 0,
    mouthWidth: 25,
    mouthLeft: 252,
    mouthRight: 252,
    mouthRoundness: 0.9,
    mouthUpper: 238,
    mouthLower: 284,
    tongue: 0.8,
    teeth: 0.3
  },
  thoughtful: {
    ...CALM,
    leftBrowOuter: 168,
    leftBrowMiddle: 164,
    leftBrowInner: 170,
    rightBrowInner: 154,
    rightBrowMiddle: 140,
    rightBrowOuter: 153,
    irisX: 5,
    irisY: -7,
    mouthX: 202,
    mouthWidth: 15,
    mouthLeft: 256,
    mouthRight: 251,
    mouthUpper: 249,
    mouthLower: 249
  }
}

type Look = Pick<Expression, "irisX" | "irisY" | "irisCross" | "gaze">

const AHEAD: Look = { irisX: 0, irisY: 0, irisCross: 0, gaze: 0 }

export const LOOKS: Record<LookName, Look> = {
  ahead: AHEAD,
  up: { ...AHEAD, irisY: -9 },
  down: { ...AHEAD, irisY: 10 },
  aside: { ...AHEAD, irisX: -8, irisY: 1 },
  inward: { ...AHEAD, irisY: 4, irisCross: 5 }
}
