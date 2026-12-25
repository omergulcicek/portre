import { INK } from "@/features/portraits/constants/palette.constants"
import type { Shape } from "@/features/portraits/types/shape.types"

const GOLD = "#f6bf45"
const ICE = "#eaf6ff"
const MAGIC = "#f58a2e"

const circle = (radius: number) =>
  `M${-radius} 0A${radius} ${radius} 0 1 0 ${radius} 0A${radius} ${radius} 0 1 0 ${-radius} 0Z`

/** Triangles from the middle, with as much room in between. */
const rays = (count: number, length: number) =>
  Array.from({ length: count }, (_, index) => {
    const at = (part: number) => {
      const angle = ((index + part) / count) * Math.PI * 2
      return `${(Math.cos(angle) * length).toFixed(1)} ${(Math.sin(angle) * length).toFixed(1)}`
    }
    return `M0 0L${at(-0.22)}L${at(0.22)}Z`
  }).join("")

const STAR = "M0 -44Q5 -5 44 0Q5 5 0 44Q-5 5 -44 0Q-5 -5 0 -44Z"

export const LIGHT: readonly Shape[] = [
  { d: circle(62), fill: "#ffffff88", stroke: "none" },
  { d: circle(40), fill: "#ffffffbb", stroke: "none" },
  { d: STAR, fill: "#ffffff" }
]

export const RAYS: readonly Shape[] = [{ d: rays(12, 420), fill: "#ffffffaa", stroke: "none" }]

export const WAVE: readonly Shape[] = [
  { d: "M-150 0A150 26 0 1 0 150 0A150 26 0 1 0 -150 0Z", stroke: "#ffffff", strokeWidth: 10 }
]

/** It flies to the left, and the string is at 0,0. */
export const ARROW: readonly Shape[] = [
  { d: "M0 0H-118", strokeWidth: 9 },
  { d: "M0 0H-118", stroke: "#a87b52", strokeWidth: 3.5 },
  { d: "M-138 0L-114 -10V10Z", fill: "#d3d8e2", strokeWidth: 4 },
  { d: "M-2 0L8 -10H-14L-24 0L-14 10H8Z", fill: "#fdfbf7", strokeWidth: 4 }
]

/** As wide as it is pulled: `width` is how far. */
export const STRING: readonly Shape[] = [{ d: "M0 -98.6L100 0L0 98.6", strokeWidth: 3.5 }]

export const SNITCH: readonly Shape[] = [
  { d: "M-14 -6Q-40 -40 -66 -26Q-52 -24 -54 -12Q-42 -14 -40 -2Q-28 -8 -14 2Z", fill: "#fdfbf7" },
  { d: "M14 -6Q40 -40 66 -26Q52 -24 54 -12Q42 -14 40 -2Q28 -8 14 2Z", fill: "#fdfbf7" },
  { d: circle(17), fill: GOLD },
  { d: "M-15 5Q0 12 15 5", strokeWidth: 3 }
]

export const FEATHER: readonly Shape[] = [
  {
    d: "M-50 30Q-46 -22 40 -44Q46 -30 32 -18L20 -16L26 -8Q8 14 -14 14L-20 8L-22 18Z",
    fill: "#fdfbf7"
  },
  { d: "M-62 42Q-30 4 24 -28", strokeWidth: 4 }
]

export const SMOKE: readonly Shape[] = [
  {
    d: "M-34 24Q-60 22 -56 -2Q-52 -22 -32 -20Q-24 -46 2 -40Q22 -50 34 -26Q58 -26 56 -2Q56 22 32 24Q16 38 0 28Q-18 38 -34 24Z",
    fill: "#a9c68c"
  }
]

/** `width` and `stretch` are how far it has burst. */
export const burst = (color: string): readonly Shape[] => [
  { d: rays(10, 92), fill: color, stroke: "none" },
  { d: circle(26), fill: "#ffffff", stroke: "none" }
]

export const FLASK: readonly Shape[] = [
  { d: "M-10 -44V-18Q-34 -8 -34 16Q-34 38 0 38Q34 38 34 16Q34 -8 10 -18V-44Z", fill: ICE },
  {
    d: "M-31 10Q-14 2 0 10Q16 18 31 10Q34 34 0 34Q-34 34 -31 10Z",
    fill: "#9b59d0",
    stroke: "none"
  },
  { d: "M-15 -46H15", strokeWidth: 9 }
]

export const DROP: readonly Shape[] = [{ d: circle(11), fill: "#c79be8", strokeWidth: 5 }]

export const CAKE: readonly Shape[] = [
  { d: "M-56 6V44Q0 60 56 44V6Z", fill: "#fbdce3" },
  {
    d: "M-56 6Q0 -12 56 6Q58 20 44 24Q34 30 26 22Q14 34 2 24Q-12 36 -22 24Q-36 32 -44 24Q-58 20 -56 6Z",
    fill: "#f29ab2"
  },
  { d: "M-24 2V-26M0 0V-30M24 2V-26", stroke: "#2fb5b0", strokeWidth: 8 },
  {
    d: "M-24 -46Q-14 -34 -24 -28Q-34 -34 -24 -46ZM0 -50Q10 -38 0 -32Q-10 -38 0 -50ZM24 -46Q34 -34 24 -28Q14 -34 24 -46Z",
    fill: GOLD,
    strokeWidth: 4
  }
]

export const CLOUD: readonly Shape[] = [
  {
    d: "M-120 30Q-160 26 -150 -8Q-138 -36 -104 -28Q-88 -66 -44 -56Q-14 -86 26 -60Q66 -76 92 -38Q140 -40 146 -4Q152 28 116 30Z",
    fill: "#5d6a86"
  }
]

/** Its tip is at 0,0. */
export const BOLT: readonly Shape[] = [
  { d: "M0 0L-6 -62H-26L4 -150H34L12 -84H32Z", fill: "#fdf3b0", strokeWidth: 5 }
]

export const SPARK: readonly Shape[] = [
  { d: "M-26 14L-6 -10L4 8L26 -16", strokeWidth: 12 },
  { d: "M-26 14L-6 -10L4 8L26 -16", stroke: "#8be0ff", strokeWidth: 6 }
]

/** From the soles down. */
export const FLAME: readonly Shape[] = [
  { d: "M-17 0H17Q18 40 0 76Q-18 40 -17 0Z", fill: MAGIC, strokeWidth: 5 },
  { d: "M-8 0H8Q8 22 0 42Q-8 22 -8 0Z", fill: "#fff3b8", stroke: "none" }
]

export const MANDALA: readonly Shape[] = [
  { d: circle(74), fill: "#f58a2e33", stroke: MAGIC, strokeWidth: 7 },
  { d: circle(58), stroke: GOLD, strokeWidth: 3 },
  { d: "M58 0L-29 50.2V-50.2ZM-58 0L29 -50.2V50.2Z", stroke: MAGIC, strokeWidth: 4 },
  { d: circle(24), stroke: GOLD, strokeWidth: 5 },
  { d: "M74 0H92M-74 0H-92M0 74V92M0 -74V-92", stroke: MAGIC, strokeWidth: 6 }
]

/** Over the whole head, with 0,0 between the brows and the top of it. */
export const HELMET: readonly Shape[] = [
  // The gap in the middle is where the plate goes.
  {
    d: "M0 -40C62 -40 90 -4 90 70V118C90 168 50 196 0 196C-50 196 -90 168 -90 118V70C-90 -4 -62 -40 0 -40ZM-34 2Q-66 14 -66 62L-58 128L-34 170H34L58 128L66 62Q66 14 34 2L14 22H-14Z",
    fill: "#e0574d"
  },
  { d: "M-90 84H-68M90 84H68", strokeWidth: 5 }
]

export const FACEPLATE: readonly Shape[] = [
  {
    d: "M-34 0L-14 20H14L34 0Q66 12 66 60L58 126L34 168H-34L-58 126L-66 60Q-66 12 -34 0Z",
    fill: GOLD
  },
  { d: "M-54 82L-16 90L-20 104L-50 100ZM54 82L16 90L20 104L50 100Z", fill: INK, strokeWidth: 4 },
  { d: "M-24 144H24", strokeWidth: 5 }
]

export const FACEPLATE_EYES: readonly Shape[] = [
  {
    d: "M-54 84L-16 92L-20 106L-50 102ZM54 84L16 92L20 106L50 102Z",
    fill: "#dff7ff",
    strokeWidth: 4
  }
]

/** The light where the suit is still growing. */
export const SEAM: readonly Shape[] = [
  { d: "M-100 0H100", stroke: "#54b8e8", strokeWidth: 11 },
  { d: "M-100 0H100", stroke: "#dff7ff", strokeWidth: 5 }
]

export const REACTOR: readonly Shape[] = [
  { d: circle(17), fill: "#dff7ff", stroke: "#211a27" },
  { d: circle(8), stroke: "#54b8e8", strokeWidth: 4 }
]

/** To the right, out of the barrel. */
export const MUZZLE: readonly Shape[] = [
  { d: "M0 -9L22 -34L28 -14L78 0L28 14L22 34L0 9Z", fill: "#f08a3c", strokeWidth: 5 },
  { d: "M0 -5L18 -12L48 0L18 12L0 5Z", fill: GOLD, stroke: "none" }
]

/** A star with many points, between two circles. */
const burstOf = (points: number, outer: number, inner: number) =>
  `M${Array.from({ length: points * 2 }, (_, index) => {
    const angle = (index / points) * Math.PI
    const radius = index % 2 ? inner : outer
    return `${(Math.cos(angle) * radius).toFixed(1)} ${(Math.sin(angle) * radius).toFixed(1)}`
  }).join("L")}Z`

/** A sparkle in the light of its own color. */
export const magicLight = (color: string): readonly Shape[] => [
  { d: circle(38), fill: `${color}55`, stroke: "none" },
  { d: STAR, fill: color, strokeWidth: 5 }
]

export const AURA: readonly Shape[] = [
  { d: burstOf(14, 290, 215), fill: "#ff8fb866", stroke: "none" },
  { d: burstOf(14, 215, 160), fill: "#f0436a66", stroke: "none" }
]

export const RIPPLE: readonly Shape[] = [
  {
    d: "M-170 0A170 30 0 1 0 170 0A170 30 0 1 0 -170 0Z",
    fill: "#f0436a55",
    stroke: "#e0304f",
    strokeWidth: 5
  }
]
