export type PortreSvgOptions = {
  /** Width and height in pixels, or only the height of a full body: it is 0.6 of it wide. 160 by default. */
  size?: number
  /** From head to toe, on its background. */
  fullBody?: boolean
  /** The head rises out of a lower background. */
  popOut?: boolean
  /**
   * The name for screen readers. A ready-made portrait has its full name by default, and any other is
   * decorative without it. An empty text makes every portrait decorative.
   */
  title?: string
  /** Goes in front of the ids in the drawing. By default it is made from the code. */
  prefix?: string
}

export type PortreGroupOptions = {
  /** Goes in front of the ids in the drawing. By default it is made from the code. */
  prefix?: string
}

/** A still portrait as the text of an `<svg>`. A code that nobody has is a ghost. */
export declare function portreSvg(code: string, options?: PortreSvgOptions): string

/**
 * The whole character without a background, as the text of a `<g>`, for an `<svg>` of your own. It stands on 0,0 and is
 * at most 84 high and 45 wide. A code that nobody has is a ghost.
 */
export declare function portreGroup(code: string, options?: PortreGroupOptions): string

/**
 * How high the shoulders are above the ground, in the units of `portreGroup`. The head starts there,
 * so it lines up characters of different heights. Medium for a code that nobody has.
 */
export declare function portreShoulders(code: string): number

/** Whether somebody has this code. `"brand"`, the ghost of Portre itself, is not a person. */
export declare function isPortreCode(code: unknown): code is string
