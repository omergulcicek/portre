import type { PARTS } from "@/features/portraits/constants/parts.constants"

export type PartName = keyof typeof PARTS

export type Portrait = { [Part in PartName]: (typeof PARTS)[Part][number] }

/** The volume of a head with its hair pressed down, from a bald one up. */
export type HatFit = "skull" | "regular" | "full"

/** How the face answers a click, from a single one to somebody who does not stop. */
export type ClickAnswer = "wink" | "happy" | "surprised" | "dizzy"

export type ExpressionName =
  | ClickAnswer
  | "calm"
  | "smile"
  | "thoughtful"
  | "curious"
  | "puffed"
  | "blowing"
  | "groove"
  | "blissful"

/** Where the eyes go on their own. Without a look they follow the pointer. */
export type LookName = "ahead" | "up" | "down" | "aside" | "inward"

/** Something small that comes and goes around the head. */
export type EffectName = "breath" | "confetti"

/** What keeps a choice from showing on the portrait. */
export type UnavailableReason =
  "headscarf" | "headwear" | "noHeadwear" | "noJewelry" | "noHair" | "shortHair" | "dotEyes"
