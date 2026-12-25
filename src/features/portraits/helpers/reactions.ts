import { ownColor } from "@/features/portraits/constants/palette.constants"
import { BUBBLE_TIME } from "@/features/portraits/helpers/bubble"
import type {
  ClickAnswer,
  ExpressionName,
  LookName,
  PartName,
  Portrait
} from "@/features/portraits/types/portrait.types"

/** What the portrait can be busy with, the most important one first. */
const REACTIONS = ["hold", "click", "copy", "choice"] as const

export type ReactionKind = (typeof REACTIONS)[number]

export type Face = { expression: ExpressionName; look?: LookName }

/** One face of a reaction and how long it stays. */
export type Step = Face & { kind: ReactionKind; time: number }

/** Something new takes over from anything that is not more important, never the other way round. */
export function mayStart(kind: ReactionKind, current: ReactionKind | null) {
  return current === null || REACTIONS.indexOf(kind) <= REACTIONS.indexOf(current)
}

/** The face that shows: a reaction, then the pointer, then what it does on its own. */
export function chooseFace(reaction: Face | null, hovered: boolean, alone: Face | null): Face {
  return reaction ?? (hovered ? { expression: "smile" } : (alone ?? { expression: "calm" }))
}

export const CLICK_TIMES: Record<ClickAnswer, number> = {
  wink: 900,
  happy: 1200,
  surprised: 1200,
  dizzy: 2200
}

/** Holding the portrait longer than this blows a gum bubble. Shorter is a click. */
export const HOLD_AFTER = 400

export const HOLD: Step = { kind: "hold", expression: "puffed", time: BUBBLE_TIME }

/** The smile afterwards is no longer part of holding, so a click may follow at once. */
export const POP: readonly Step[] = [
  { kind: "hold", expression: "startled", time: 450 },
  { kind: "hold", expression: "blinking", time: 150 },
  { kind: "hold", expression: "startled", time: 250 },
  { kind: "copy", expression: "smile", time: 900 }
]

export const CHEER: readonly Step[] = [{ kind: "copy", expression: "happy", time: 1300 }]

const CHOICE_TIME = 850

const LOOKS: Record<PartName, LookName> = {
  face: "ahead",
  skin: "ahead",
  eyes: "ahead",
  eyeColor: "ahead",
  nose: "inward",
  mouth: "down",
  beard: "down",
  hair: "up",
  hairColor: "up",
  hairpin: "up",
  headwear: "up",
  headwearColor: "up",
  clothes: "down",
  clothesColor: "down",
  necklace: "down",
  glasses: "inward",
  earrings: "aside",
  headphones: "aside",
  accessoryColor: "aside",
  background: "aside",
  height: "ahead",
  build: "ahead",
  bottoms: "down",
  bottomsColor: "down",
  shoes: "down",
  shoesColor: "down"
}

/** The face for something new on the head. Every other part, and every color, only gets a look. */
const NEW_PART_FACES: Partial<Record<PartName, ExpressionName>> = {
  hair: "smile",
  headwear: "smile",
  hairpin: "smile",
  glasses: "curious"
}

/** The accessories share their color, so the eyes go to one that is there. */
function lookAt(part: PartName, { earrings, necklace }: Portrait): LookName {
  if (part !== "accessoryColor" || earrings !== "none") return LOOKS[part]
  return necklace === "none" ? "up" : "down"
}

/** What was picked: a hairstyle can take a hat off, and some options bring their own color. */
function pickedPart(changed: readonly PartName[], after: Portrait) {
  if (changed.length === 1) return changed[0]
  if (changed.length === 2 && changed.includes("hair") && changed.includes("headwear"))
    return "hair"
  return changed.find((part) => {
    const colors = ownColor(part, after[part])
    return colors && changed.every((other) => other === part || other in colors)
  })
}

/** The answer to a choice, or a single smile when the whole portrait is another one. */
export function answerChange(before: Portrait, after: Portrait): Step | null {
  const changed = (Object.keys(after) as PartName[]).filter((part) => before[part] !== after[part])
  if (changed.length === 0) return null

  const part = pickedPart(changed, after)
  if (!part) return { kind: "choice", expression: "smile", time: CHOICE_TIME }

  const expression = after[part] === "none" ? undefined : NEW_PART_FACES[part]
  return {
    kind: "choice",
    expression: expression ?? "calm",
    look: lookAt(part, after),
    time: CHOICE_TIME
  }
}

type Moment = { face: Face | null; time: number }

const ALONE: readonly Moment[] = [
  { face: null, time: 7000 },
  { face: { expression: "smile" }, time: 1300 },
  { face: null, time: 5700 },
  { face: { expression: "thoughtful" }, time: 1300 }
]

/** It listens for a while, closes its eyes at the best part, and takes a break. */
const WITH_MUSIC: readonly Moment[] = [
  { face: null, time: 3500 },
  { face: { expression: "groove" }, time: 2700 },
  { face: { expression: "blissful" }, time: 2000 },
  { face: { expression: "groove" }, time: 1700 },
  { face: null, time: 5500 }
]

/** What the portrait does while nobody touches it, one moment after the other. */
export function momentAlone(turn: number, music: boolean): Moment {
  const moments = music ? WITH_MUSIC : ALONE
  return moments[turn % moments.length] ?? { face: null, time: 1000 }
}
