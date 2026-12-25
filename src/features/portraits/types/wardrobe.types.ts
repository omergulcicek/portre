import type { ReactNode } from "react"

import type { BodyCostumeProps } from "@/features/portraits/components/BodyCostume"
import type { HeldInFrontProps } from "@/features/portraits/components/HeldInFront"
import type { PortraitCostumeProps } from "@/features/portraits/components/PortraitCostume"
import type { PortraitCostumeHatProps } from "@/features/portraits/components/PortraitCostumeHat"
import type { CharacterId } from "@/features/portraits/constants/characters.constants"
import type { HeldName, Holding } from "@/features/portraits/constants/held.constants"
import type { Tone } from "@/features/portraits/constants/palette.constants"
import type { SignatureTrick } from "@/features/portraits/types/trick.types"

/** What makes one face unmistakable. It belongs to the name: with a change it is somebody else. */
export type Trait = {
  /** Instead of the round ones. */
  ears?: (tone: Tone) => ReactNode
  /** On the forehead, where the hair hides the start of it. */
  forehead?: ReactNode
  /** On top of the hair, but under a hat. */
  hair?: ReactNode
  /** The two brows are one line. */
  joinedBrows?: boolean
  /** Thick brows and pale cheeks. */
  strongBrows?: boolean
  /** How far the hat is turned, in degrees. */
  hatTilt?: number
  /** The pattern of the clothes, instead of their color. */
  cloth?: (props: { id: string; scale: number }) => ReactNode
}

/** Everything that only the ready-made portraits need. It is a file of its own, see wardrobe.ts. */
export type Wardrobe = {
  characters: Readonly<Record<CharacterId, string>>
  names: Readonly<Record<CharacterId, string>>
  holding: Partial<Record<CharacterId, Holding>>
  /** Only their names. Each is loaded when it is played for the first time. */
  powers: Partial<Record<CharacterId, SignatureTrick>>
  /** The powers that need no full body. */
  closeUps: readonly SignatureTrick[]
  /** The ones without the legs. */
  halfBodies: readonly SignatureTrick[]
  clothes: (props: PortraitCostumeProps) => ReactNode
  top: (props: BodyCostumeProps) => ReactNode
  headwear: (props: PortraitCostumeHatProps) => ReactNode
  traits: Partial<Record<CharacterId, Trait>>
  item: (name: HeldName) => ReactNode
  isOver: (name: HeldName) => boolean
  inFront: (props: HeldInFrontProps) => ReactNode
}
