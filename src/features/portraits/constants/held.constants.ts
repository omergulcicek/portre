import type { CharacterId } from "@/features/portraits/constants/characters.constants"
import type { Shape } from "@/features/portraits/types/shape.types"

const WOOD = "#8a5a3c"
const METAL = "#d3d8e2"
const GOLD = "#f5bd42"
const IVORY = "#fbf5e8"

/**
 * What a character holds, in the units of the body. The hand is at 0,0, down is positive, and to the
 * right is away from the body, on both sides. `tilt` leans it, so it does not hide behind the arm.
 */
export const HELD = {
  // Half of the big one in trick-swordplay.constants.tsx, which takes its place there.
  sword: {
    tilt: -16,
    shapes: [
      { d: "M-1.2 3.4L-1 17L0 25L1 17L1.2 3.4Z", fill: METAL, strokeWidth: 0.85 },
      { d: "M0 3.4V25L1 17L1.2 3.4Z", fill: "#a4aec2", stroke: "none" },
      {
        d: "M0 4.4L-1.4 3.5L-4.3 3.4L-5.7 4.1L-6.1 1.9L-4.4 2.4H4.4L6.1 1.9L5.7 4.1L4.3 3.4L1.4 3.5Z",
        fill: METAL,
        strokeWidth: 0.85
      },
      { d: "M-0.8 -4.6H0.8V2.4H-0.8Z", fill: "#4a3a42", strokeWidth: 0.85 }
    ]
  },
  cutlass: {
    tilt: -14,
    shapes: [
      { d: "M-1.4 5Q-2 13 3.6 19.5Q3.6 11 1.6 5Z", fill: METAL },
      { d: "M-3.4 3.4H3.4V5.2H-3.4Z", fill: GOLD },
      { d: "M2.8 4Q5.4 0 1 -4.4", stroke: GOLD, strokeWidth: 1.4 }
    ]
  },
  hammer: {
    tilt: -12,
    shapes: [
      { d: "M-0.4 -5.6Q-3.4 -10 0 -10.4Q3.4 -10 0.4 -5.6", strokeWidth: 1.4 },
      { d: "M-1.1 -6H1.1V11H-1.1Z", fill: WOOD },
      { d: "M-1 5.4L1 4M-1 7.8L1 6.4M-1 10.2L1 8.8", strokeWidth: 0.6 },
      { d: "M-6 9.6H6L7.4 11V17.6L6 19H-6L-7.4 17.6V11Z", fill: "#a9b1c1" },
      { d: "M-4.8 11.6H4.8V17H-4.8Z", fill: METAL, strokeWidth: 0.7 }
    ]
  },
  battleAxe: {
    tilt: -12,
    shapes: [
      { d: "M-1 -13H1V16.5H-1Z", fill: WOOD },
      {
        d: "M0 9.4Q3 9.6 5.8 7.6Q7.8 11.4 5.8 15.4Q3 13.4 0 13.6Q-3 13.4 -5.8 15.4Q-7.8 11.4 -5.8 7.6Q-3 9.6 0 9.4Z",
        fill: METAL
      }
    ]
  },
  staff: {
    tilt: 9,
    front: true,
    shapes: [
      { d: "M-0.9 17.5L-1 -21H1L0.9 17.5Z", fill: IVORY },
      // Closed like a bud, with the light between its branches.
      {
        d: "M-1.2 -21Q-1.8 -25 -5.4 -29.4Q-5 -34.4 -1.6 -40L0 -37.2L1.6 -40Q5 -34.4 5.4 -29.4Q1.8 -25 1.2 -21Z",
        fill: IVORY
      },
      { d: "M0 -36Q3.8 -31 0 -26.4Q-3.8 -31 0 -36Z", fill: "#7d8496", strokeWidth: 0.8 },
      { d: "M-3.3 -29.4Q-1.8 -26 0 -24Q1.8 -26 3.3 -29.4", strokeWidth: 0.7 },
      { d: "M-1.8 -20.6L0 -22.4L1.8 -20.6L1.1 -18.2H-1.1Z", fill: IVORY, strokeWidth: 1 }
    ]
  },
  scepter: {
    tilt: 9,
    front: true,
    shapes: [
      { d: "M-0.8 17V-20H0.8V17Z", fill: GOLD },
      { d: "M-1 -19Q-6 -22 -3.4 -29Q-2.6 -25 0 -24.4Q4 -25.4 4.4 -32Q8 -23 1 -19Z", fill: GOLD },
      { d: "M0 -24.6A2.2 2.2 0 1 1 0 -20.2A2.2 2.2 0 1 1 0 -24.6Z", fill: "#54b8e8" }
    ]
  },
  wand: {
    tilt: -20,
    shapes: [{ d: "M-1 -4.4H1L0.5 13H-0.5Z", fill: WOOD }]
  },
  umbrella: {
    tilt: -10,
    shapes: [
      { d: "M0 -3V-5.4Q3.6 -8 3.6 -4", strokeWidth: 1.6 },
      { d: "M-1 2.6H1L3 6Q2.2 13 0 19Q-2.2 13 -3 6Z", fill: "#f29ab2" },
      { d: "M0 5.4V15" }
    ]
  },
  bow: {
    tilt: 0,
    front: true,
    shapes: [
      { d: "M-3 -17V17", strokeWidth: 0.6, className: "portrait-string" },
      { d: "M-3 -17Q5.4 -10 1.2 0Q5.4 10 -3 17", stroke: "#211a27", strokeWidth: 3 },
      { d: "M-3 -17Q5.4 -10 1.2 0Q5.4 10 -3 17", stroke: WOOD, strokeWidth: 1.1 }
    ]
  },
  // The grip is in the hand, and the barrel points where the arm does.
  pistol: {
    tilt: 0,
    shapes: [
      { d: "M2.4 -1.6L-5.6 -2.6L-6.4 1.2L2.4 2.4Z", fill: "#5d5368" },
      { d: "M1.6 -3H4.8V11.6H2.4L1.6 10.4Z", fill: "#aab2c2" },
      { d: "M1.6 3Q-1.6 3.6 -1.2 6.4L1.6 6.4M3.2 5.4V9", strokeWidth: 0.8 }
    ]
  },
  chaos: {
    tilt: 0,
    front: true,
    shapes: [
      { d: "M-7 -1A7 7 0 1 0 7 -1A7 7 0 1 0 -7 -1Z", fill: "#f0436a55", stroke: "none" },
      {
        d: "M-5 1Q-5.6 -5 -2 -8.4Q-1.6 -5.6 0.4 -4.8Q2.2 -6.4 2 -9.6Q6.4 -5 5 1",
        stroke: "#f0436a",
        strokeWidth: 1.3
      }
    ]
  },
  ring: {
    tilt: 0,
    shapes: [
      { d: "M-2.2 5.6A2.2 2.2 0 1 0 2.2 5.6A2.2 2.2 0 1 0 -2.2 5.6Z", strokeWidth: 3 },
      {
        d: "M-2.2 5.6A2.2 2.2 0 1 0 2.2 5.6A2.2 2.2 0 1 0 -2.2 5.6Z",
        stroke: GOLD,
        strokeWidth: 1.2
      }
    ]
  },
  starlight: {
    tilt: 0,
    shapes: [{ d: "M0 1Q1 6 6 7Q1 8 0 13Q-1 8 -6 7Q-1 6 0 1Z", fill: "#fdfbf7" }]
  },
  gauntlet: {
    tilt: 0,
    over: true,
    shapes: [
      { d: "M-3.4 0A3.4 3.4 0 1 0 3.4 0A3.4 3.4 0 1 0 -3.4 0Z", fill: "#e0574d" },
      { d: "M-3.6 -5.4H3.2V-2.4H-3.6Z", fill: GOLD }
    ]
  }
} as const satisfies Record<
  string,
  {
    tilt: number
    /** In front of the hand, not in it. */
    over?: boolean
    /** Long hair and sleeves would hide it, so it is drawn on top of them. */
    front?: boolean
    shapes: readonly Shape[]
  }
>

export type HeldName = keyof typeof HELD

/** By the side of the drawing. */
export type Holding = { left?: HeldName; right?: HeldName }

export const HOLDING: Partial<Record<CharacterId, Holding>> = {
  gandalf: { right: "staff" },
  frodo: { right: "ring" },
  legolas: { left: "bow" },
  aragorn: { right: "sword" },
  gimli: { left: "battleAxe", right: "battleAxe" },
  galadriel: { right: "starlight" },
  "harry-potter": { right: "wand" },
  hermione: { right: "wand" },
  ron: { right: "wand" },
  dumbledore: { right: "wand" },
  snape: { right: "wand" },
  hagrid: { right: "umbrella" },
  thor: { right: "hammer" },
  "jack-sparrow": { right: "cutlass" },
  "black-widow": { left: "pistol", right: "pistol" },
  "scarlet-witch": { left: "chaos", right: "chaos" },
  loki: { right: "scepter" }
}
