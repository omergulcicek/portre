/** Draws one shape on both sides of the body. */
export const bothSides = (path: string) =>
  [undefined, "scale(-1 1)"].map((transform) => ({ key: transform ?? "right", d: path, transform }))
