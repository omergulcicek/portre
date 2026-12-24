/** Everything that can be set on `<Portre />` besides the portrait itself. */
export type PortreOptions = {
  /** The head rises out of a lower background. It all still fits in `size`. */
  popOut: boolean
  /** Width and height in pixels. */
  size: number
  /** The eyes follow the pointer. */
  followPointer: boolean
  blink: boolean
  /** Answers when it is hovered, clicked or held down. */
  reactions: boolean
  /** Off, it is a still drawing, whatever the three options above say. */
  animated: boolean
}

export type PortreProps = Partial<PortreOptions> & {
  /** The portrait code, as in the address of a shared portrait. */
  id: string
  /** What the portrait is called for screen readers. Without it, a still portrait is decorative. */
  title?: string
}
