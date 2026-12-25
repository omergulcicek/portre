import type { ReactNode } from "react"

import type { BodyCostumeProps } from "@/features/portraits/components/BodyCostume"
import type { HeldInFrontProps } from "@/features/portraits/components/HeldInFront"
import type { KaftanChestProps } from "@/features/portraits/components/KaftanChest"
import type { KaftanCloakProps } from "@/features/portraits/components/KaftanCloak"
import type { PortraitCostumeProps } from "@/features/portraits/components/PortraitCostume"
import type { PortraitCostumeHatProps } from "@/features/portraits/components/PortraitCostumeHat"
import type { CharacterId } from "@/features/portraits/constants/characters.constants"
import type { Expression } from "@/features/portraits/constants/expressions.constants"
import type { HeldName, Holding } from "@/features/portraits/constants/held.constants"
import type { Tone } from "@/features/portraits/constants/palette.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import type { SignatureTrick } from "@/features/portraits/types/trick.types"

/** What makes one face unmistakable. It belongs to the name: with a change it is somebody else. */
export type Trait = {
  /** Instead of the round ones. */
  ears?: (tone: Tone) => ReactNode
  /** On the forehead, where the hair hides the start of it. */
  forehead?: ReactNode
  /** Instead of the hair of the portrait. */
  ownHair?: ReactNode
  /** On the lids: next to the brow, and next to the eye. */
  eyeShadow?: readonly [string, string]
  /** The color of a lipstick. */
  lips?: string
  /** On top of the hair, but under a hat. */
  hair?: ReactNode
  /** The two brows are one line. */
  joinedBrows?: boolean
  /** Thick brows and pale cheeks. */
  strongBrows?: boolean
  /** The outline of the mustache, instead of the one of the beard. */
  mustache?: string
  /** Changes every expression. */
  mimic?: (expression: Expression) => Expression
  /** Instead of the hat of the portrait. */
  hat?: ReactNode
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
  /** For clothes that turn into the ones of a body, see KaftanChest.tsx. */
  chest: (props: KaftanChestProps & Pick<Portrait, "clothes"> & { skin: string }) => ReactNode
  /** Behind the body. */
  cloak: (props: KaftanCloakProps & Pick<Portrait, "clothes">) => ReactNode
  headwear: (props: PortraitCostumeHatProps) => ReactNode
  traits: Partial<Record<CharacterId, Trait>>
  item: (name: HeldName) => ReactNode
  isOver: (name: HeldName) => boolean
  inFront: (props: HeldInFrontProps) => ReactNode
}
