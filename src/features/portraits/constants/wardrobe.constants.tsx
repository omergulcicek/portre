import { BodyCostume } from "@/features/portraits/components/BodyCostume"
import { HeldInFront } from "@/features/portraits/components/HeldInFront"
import { HeldItem } from "@/features/portraits/components/HeldItem"
import { PortraitCostume } from "@/features/portraits/components/PortraitCostume"
import { PortraitCostumeHat } from "@/features/portraits/components/PortraitCostumeHat"
import { PortraitElfEars } from "@/features/portraits/components/PortraitElfEars"
import { PortraitGrayTemples } from "@/features/portraits/components/PortraitGrayTemples"
import { PortraitScar } from "@/features/portraits/components/PortraitScar"
import { PortraitSequins } from "@/features/portraits/components/PortraitSequins"
import { PortraitTiara } from "@/features/portraits/components/PortraitTiara"
import { CHARACTERS } from "@/features/portraits/constants/characters.constants"
import { FULL_NAMES } from "@/features/portraits/constants/full-names.constants"
import { HELD, HOLDING } from "@/features/portraits/constants/held.constants"
import {
  CLOSE_UPS,
  HALF_BODIES,
  SIGNATURE_TRICKS
} from "@/features/portraits/constants/signature-tricks.constants"
import type { Trait, Wardrobe } from "@/features/portraits/types/wardrobe.types"

const ELF: Trait = { ears: (tone) => <PortraitElfEars {...tone} /> }

/** Never import it, or everybody loads it: `getWardrobe` has it as soon as somebody needs it. */
export const WARDROBE: Wardrobe = {
  characters: CHARACTERS,
  names: FULL_NAMES,
  holding: HOLDING,
  powers: SIGNATURE_TRICKS,
  closeUps: CLOSE_UPS,
  halfBodies: HALF_BODIES,
  clothes: (props) => <PortraitCostume {...props} />,
  top: (props) => <BodyCostume {...props} />,
  headwear: (props) => <PortraitCostumeHat {...props} />,
  traits: {
    legolas: ELF,
    galadriel: ELF,
    "harry-potter": { forehead: <PortraitScar /> },
    "frida-kahlo": { joinedBrows: true },
    "scarlet-witch": { hair: <PortraitTiara /> },
    "doctor-strange": { hair: <PortraitGrayTemples /> },
    "michael-jackson": {
      strongBrows: true,
      hatTilt: -9,
      cloth: (props) => <PortraitSequins {...props} />
    }
  },
  item: (name) => <HeldItem name={name} />,
  isOver: (name) => "over" in HELD[name],
  inFront: (props) => <HeldInFront {...props} />
}
