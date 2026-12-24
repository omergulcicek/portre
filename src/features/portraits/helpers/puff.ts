import type { Portrait } from "@/features/portraits/types/portrait.types"

/** How far a full cheek pushes the points of an outline, which moves the line about half as far. */
const REACH = 34
const TOP = 185
const BOTTOM = 310

/** A square jaw is already as wide as its cheeks can get, so they take less air. */
export const airIn = (face: Portrait["face"], cheeks: number) =>
  face === "square" ? cheeks * 0.6 : cheeks

/**
 * Pushes the cheeks of a face, a beard or a scarf outwards, all by the same rule, so they stay
 * together. The path may only hold absolute "x y" pairs: no H, V or A.
 */
export function puff(path: string, amount: number) {
  if (amount === 0) return path

  return path.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x: string, y: string) => {
    const side = Number(x) - 200
    const height = Math.min(1, Math.max(0, (Number(y) - TOP) / (BOTTOM - TOP)))
    // The middle of the face stays where it is, and so do the ears and the chin.
    const width = Math.min(1, Math.max(0, (Math.abs(side) - 35) / 40))
    const push = Math.sign(side) * REACH * amount * width * Math.sin(Math.PI * height ** 1.2)
    return `${Math.round((Number(x) + push) * 10) / 10} ${y}`
  })
}
