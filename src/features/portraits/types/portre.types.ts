/** What the code in the "Use it on your site" section is written in. */
export type SnippetLanguage = "html" | "react" | "vue"

/** Everything that can be set on `<Portre />` besides the portrait itself. */
export type PortreOptions = {
  /** The head rises out of a lower background. It all still fits in `size`. */
  popOut: boolean
  /** From head to toe, on a higher background. */
  fullBody: boolean
  /** Width and height in pixels. Of a full body it is the height, and the width is 0.6 of it. */
  size: number
  /** The eyes follow the pointer. */
  followPointer: boolean
  blink: boolean
  /** Answers when it is hovered, clicked or held down. */
  reactions: boolean
  /** Off, it is a still drawing, whatever the three options above say. */
  animated: boolean
}

export type PortreIdProps = Partial<PortreOptions> & {
  /** The portrait code, as in the address of a shared portrait. */
  id: string
  /**
   * What the portrait is called for screen readers. A ready-made one has its full name by default, and
   * any other is decorative without it. An empty text makes every portrait decorative.
   */
  title?: string
}

/** On its own it is somebody else every time. With a text or a number it is always the same one. */
type Random = boolean | string | number

/** What the npm package takes. An `id` goes first, and `random` is for who has none. */
export type PortreProps = Omit<PortreIdProps, "id"> &
  ({ id: string; random?: Random } | { id?: string; random: Random })
