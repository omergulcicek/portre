import type { CSSProperties } from "react"

import { INK } from "@/features/portraits/constants/palette.constants"

/** Where each piece starts around the head, where it flies to, and how much it turns. */
const PIECES = [
  { x: 96, y: 150, toX: -44, toY: -46, turn: -160, color: "#f6bf45" },
  { x: 108, y: 104, toX: -40, toY: -44, turn: 200, color: "#e2574c" },
  { x: 142, y: 72, toX: -28, toY: -34, turn: -220, color: "#fbf8f2" },
  { x: 184, y: 58, toX: -10, toY: -26, turn: 170, color: "#8f76c4" },
  { x: 222, y: 58, toX: 14, toY: -28, turn: -190, color: "#f6bf45" },
  { x: 258, y: 72, toX: 30, toY: -34, turn: 210, color: "#e2574c" },
  { x: 292, y: 104, toX: 40, toY: -42, turn: -170, color: "#2fb8b3" },
  { x: 304, y: 150, toX: 46, toY: -48, turn: 180, color: "#f08fae" },
  { x: 92, y: 196, toX: -42, toY: -30, turn: 150, color: "#2fb8b3" },
  { x: 308, y: 196, toX: 42, toY: -32, turn: -150, color: "#fbf8f2" }
] as const

const SHAPES = ["M-9 -5L9 -5L9 5L-9 5Z", "M0 -10L9 7L-9 7Z", "M-7 0A7 7 0 1 1 7 0A7 7 0 1 1 -7 0Z"]

export function PortraitConfetti() {
  return PIECES.map(({ x, y, toX, toY, turn, color }, index) => (
    <g key={color + x} transform={`translate(${x} ${y})`}>
      <path
        className="portrait-confetti"
        style={{ "--x": `${toX}px`, "--y": `${toY}px`, "--turn": `${turn}deg` } as CSSProperties}
        d={SHAPES[index % SHAPES.length]}
        fill={color}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </g>
  ))
}
