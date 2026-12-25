/** The gold card of Gitscout. Like the drawings, it does not follow the theme. */
export const CARD_COLORS = {
  ground: "#edc04a",
  edge: "#ffeaa0",
  ink: "#241900",
  muted: "#5c4508",
  verified: "#0072b8",
  check: "#ffffff",
  fold: "#96690d",
  /** The shadow under the card. */
  glow: "#b0820f",
  shadow: "#000000"
} as const

/** In the order of the card: activity, impact, community, reputation, consistency, experience. */
export type CardStats = readonly [number, number, number, number, number, number]

/** The author's own card, with the ratings it has on gitscout.io. */
export const AUTHOR_CARD = {
  name: "Ömer Gülçiçek",
  rating: 80,
  stats: [89, 78, 70, 70, 83, 85] as CardStats
}

/** Strokes of these widths add up to the soft shadow on the photo. */
export const CARD_SHADOW = [6.75, 4.5, 2.25] as const

/** The photo of the card on the grid of the drawing below, which reaches 5 past it. */
export const CARD_PHOTO = { width: 210, height: 192, bleed: 5 } as const

/**
 * The drawing over and under the photo, for the medium card without a flag: `skylineArt()` of the
 * Gitscout repo made it with `fittedSkyline("medium", "Frontend", false)`.
 */
export const CARD_ART = {
  folds:
    "M48 -4h3v3h-3zM48 -1h6v3h-6zM-4 47h6v3h-6zM-1 50h3v3h-3zM-4 190h4v3h-4zM-2 193h2v3h-2zM210 190h4v3h-4zM210 193h2v3h-2z",
  relief:
    "M0 174V174H8.08V178H16.15V178H24.23V178H32.31V182H40.38V178H48.46V176H56.54V182H64.62V184H72.69V182H80.77V184H88.85V176H96.92V174H105V178H113.08V174H121.15V174H129.23V178H137.31V182H145.38V184H153.46V184H161.54V174H169.62V162H177.69V166H185.77V168H193.85V154H201.92V160H210M48 0V25H52V29H80V43H76V43H76V47H0",
  ground:
    "M0 192A0 0 0 0 1 0 192V190H-4V176H0V174H8.08V178H16.15V178H24.23V178H32.31V182H40.38V178H48.46V176H56.54V182H64.62V184H72.69V182H80.77V184H88.85V176H96.92V174H105V178H113.08V174H121.15V174H129.23V178H137.31V182H145.38V184H153.46V184H161.54V174H169.62V162H177.69V166H185.77V168H193.85V154H201.92V160H210V162H214V190H210V192A0 0 0 0 1 210 192zM-1 -4H48V25H52V29H80V43H76V43H76V47H-4V-1H-1z",
  edges:
    "M-4 176h4.05v2h-4.05zM210 162h4v2h-4zM0 174h8.13v2h-8.13zM8.08 178h8.13v2h-8.13zM16.15 178h8.13v2h-8.13zM24.23 178h8.13v2h-8.13zM32.31 182h8.13v2h-8.13zM40.38 178h8.13v2h-8.13zM48.46 176h8.13v2h-8.13zM56.54 182h8.13v2h-8.13zM64.62 184h8.13v2h-8.13zM72.69 182h8.13v2h-8.13zM80.77 184h8.13v2h-8.13zM88.85 176h8.13v2h-8.13zM96.92 174h8.13v2h-8.13zM105 178h8.13v2h-8.13zM113.08 174h8.13v2h-8.13zM121.15 174h8.13v2h-8.13zM129.23 178h8.13v2h-8.13zM137.31 182h8.13v2h-8.13zM145.38 184h8.13v2h-8.13zM153.46 184h8.13v2h-8.13zM161.54 174h8.13v2h-8.13zM169.62 162h8.13v2h-8.13zM177.69 166h8.13v2h-8.13zM185.77 168h8.13v2h-8.13zM193.85 154h8.13v2h-8.13zM201.92 160h8.13v2h-8.13zM-1 -4h49v2h-49zM-4 -1h3v2h-3zM-4 45h80v2h-80zM48 25h4v2h-4zM52 29h28v2h-28zM76 41h4v2h-4z",
  halo: "M196 133h3v3h-3zM187 136h3v3h-3zM190 136h3v3h-3zM193 136h3v3h-3zM199 136h3v3h-3zM184 139h3v3h-3zM199 139h3v3h-3zM181 142h3v3h-3zM202 142h3v3h-3zM181 145h3v3h-3zM187 145h3v3h-3zM196 145h3v3h-3zM202 145h3v3h-3zM181 148h3v3h-3zM202 148h3v3h-3zM184 151h3v3h-3zM190 151h3v3h-3zM193 151h3v3h-3zM199 151h3v3h-3z",
  mascot:
    "M196 136h3v3h-3zM187 139h3v3h-3zM190 139h3v3h-3zM193 139h3v3h-3zM196 139h3v3h-3zM184 142h3v3h-3zM187 142h3v3h-3zM190 142h3v3h-3zM193 142h3v3h-3zM196 142h3v3h-3zM199 142h3v3h-3zM184 145h3v3h-3zM190 145h3v3h-3zM193 145h3v3h-3zM199 145h3v3h-3zM184 148h3v3h-3zM187 148h3v3h-3zM190 148h3v3h-3zM193 148h3v3h-3zM196 148h3v3h-3zM199 148h3v3h-3zM187 151h3v3h-3zM196 151h3v3h-3z"
} as const

/** The mark next to the address, on a grid of 6 x 6. */
export const CARD_MARK = "M4 0h1v2h1v3H5v1H4V5H2v1H1V5H0V2h1V1h3zM1 3v1h1V3zM4 3v1h1V3z"
