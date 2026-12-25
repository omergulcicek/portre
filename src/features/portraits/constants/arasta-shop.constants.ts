import { GROUND, STREET_SCALE } from "@/features/portraits/constants/body.constants"
import { FULL_BODY_FRAME } from "@/features/portraits/constants/frames.constants"

/** The paints of Arasta. Like the drawing, they do not follow the theme. */
export const SHOP_COLORS = {
  ink: "#1c1c1a",
  sky: "#dcebf0",
  cloud: "#ffffff",
  pavement: "#b9b5a8",
  wall: "#a0d9ca",
  accent: "#08857c",
  light: "#ffffff",
  glass: "#f7fbfb",
  room: "#f1dfc8",
  doorway: "#ecdcb9",
  steam: "#ffffff",
  knob: "#f2b632",
  open: "#1d7a4c",
  address: "#b8232b",
  machine: "#e0705a",
  metal: "#4c5a70",
  coffee: "#6b4230",
  cup: "#7fc4bd",
  cat: "#e39a45",
  nose: "#d98880"
} as const

/** The outline of everything in Arasta. */
export const SHOP_LINE = {
  stroke: SHOP_COLORS.ink,
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round"
} as const

/** The part of the street in the picture. The ground is at y = 0. */
export const SHOP_VIEW = { x: -23, y: -262, width: 230, height: 284 } as const

/** The shop window and the inside of it. */
export const SHOP_WINDOW = { x: 12, y: -84, width: 104, height: 64 } as const

const { viewY, viewWidth, viewHeight } = FULL_BODY_FRAME

/** The box of the owner, who stands in the middle of the door with the feet at y = 0. */
export const SHOP_OWNER = {
  x: 144 - (viewWidth * STREET_SCALE) / 2,
  y: (viewY - GROUND) * STREET_SCALE,
  width: viewWidth * STREET_SCALE,
  height: viewHeight * STREET_SCALE
} as const
