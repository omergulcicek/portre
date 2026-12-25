export type PortreProps = {
  /** The portrait code, as in the address of a shared portrait. */
  id: string
  /**
   * The name for screen readers. A ready-made portrait has its full name by default, and any other is
   * decorative without it. An empty text makes every portrait decorative.
   */
  title?: string
  /** Width and height in pixels, or only the height of a full body. 160 by default. */
  size?: number
  /** From head to toe. The drawing is 0.6 of its height wide. */
  fullBody?: boolean
  /** The head rises out of a lower background. It all still fits in `size`. */
  popOut?: boolean
  /** The eyes follow the pointer. On by default. */
  followPointer?: boolean
  /** On by default. */
  blink?: boolean
  /** Answers when it is hovered, clicked or held down. On by default. */
  reactions?: boolean
  /** Off, it is a still drawing, whatever the three options above say. On by default. */
  animated?: boolean
}

/** The attributes of `<portre-avatar>`. What is on by default is turned off with "false". */
export type PortreAvatarAttributes = {
  /** The portrait code, as in the address of a shared portrait. */
  code: string
  /**
   * The name for screen readers. A ready-made portrait has its full name by default, and any other is
   * decorative without it. An empty text makes every portrait decorative.
   */
  label?: string
  /** Width and height in pixels, or only the height of a full body. 160 by default. */
  size?: number | string
  "full-body"?: boolean | "" | "true" | "false"
  "pop-out"?: boolean | "" | "true" | "false"
  "follow-pointer"?: "true" | "false"
  blink?: "true" | "false"
  reactions?: "true" | "false"
  animated?: "true" | "false"
}
