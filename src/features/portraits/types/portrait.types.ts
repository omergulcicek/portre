import type { CharacterId } from "@/features/portraits/constants/characters.constants"
import type { PARTS } from "@/features/portraits/constants/parts.constants"

export type PartName = keyof typeof PARTS

export type Portrait = { [Part in PartName]: (typeof PARTS)[Part][number] } & {
  /** Who this is, when the portrait came from the name of a ready-made one. */
  character?: CharacterId
}

/** The volume of a head with its hair pressed down, from a bald one up. */
export type HatFit = "skull" | "regular" | "full"

/** How the face answers a click, from a single one to somebody who does not stop. */
export type ClickAnswer = "wink" | "happy" | "surprised" | "dizzy"

export type ExpressionName =
  | ClickAnswer
  | "calm"
  | "sheepish"
  | "smile"
  | "thoughtful"
  | "curious"
  | "puffed"
  | "startled"
  | "blinking"
  | "groove"
  | "blissful"
  | "tongueOut"
  | "frightened"
  | "overGlasses"
  | "overGlassesWink"
  | "confident"
  | "languid"
  | "languidClosed"
  | "angry"
  | "roaring"

/** Where the eyes go on their own. Without a look they follow the pointer. */
export type LookName = "ahead" | "up" | "down" | "aside" | "inward"

/** Something small that comes and goes around the head, or out of the mouth. */
export type Effect =
  | { name: "confetti" | "bubble" }
  /** `size` is how big the bubble was, from 0 to 1. */
  | { name: "bubbleShrink" | "pop"; size: number }

/** What keeps a choice from showing on the portrait. */
export type UnavailableReason =
  | "headscarf"
  | "headwear"
  | "overalls"
  | "noHeadwear"
  | "noJewelry"
  | "noHair"
  | "shortHair"
  | "dotEyes"
