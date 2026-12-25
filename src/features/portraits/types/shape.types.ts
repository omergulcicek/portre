/** One path of a small drawing. Without a fill it is only a line. */
export type Shape = {
  d: string
  fill?: string
  stroke?: string
  strokeWidth?: number
  className?: string
}
