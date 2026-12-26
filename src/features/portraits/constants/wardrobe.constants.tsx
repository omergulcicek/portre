import { BodyCostume } from "@/features/portraits/components/BodyCostume"
import { GalaChest } from "@/features/portraits/components/GalaChest"
import { GownChest } from "@/features/portraits/components/GownChest"
import { HeldInFront } from "@/features/portraits/components/HeldInFront"
import { HeldItem } from "@/features/portraits/components/HeldItem"
import { KaftanChest } from "@/features/portraits/components/KaftanChest"
import { KaftanCloak } from "@/features/portraits/components/KaftanCloak"
import { PortraitBouffant } from "@/features/portraits/components/PortraitBouffant"
import { PortraitBrocade } from "@/features/portraits/components/PortraitBrocade"
import { PortraitCoiffure } from "@/features/portraits/components/PortraitCoiffure"
import { PortraitCostume } from "@/features/portraits/components/PortraitCostume"
import { PortraitCostumeHat } from "@/features/portraits/components/PortraitCostumeHat"
import { PortraitElfEars } from "@/features/portraits/components/PortraitElfEars"
import { PortraitGrayTemples } from "@/features/portraits/components/PortraitGrayTemples"
import { PortraitLeaningCap } from "@/features/portraits/components/PortraitLeaningCap"
import { PortraitPleats } from "@/features/portraits/components/PortraitPleats"
import { PortraitPolkaDots } from "@/features/portraits/components/PortraitPolkaDots"
import { PortraitScar } from "@/features/portraits/components/PortraitScar"
import { PortraitSequins } from "@/features/portraits/components/PortraitSequins"
import { PortraitSultanTurban } from "@/features/portraits/components/PortraitSultanTurban"
import { PortraitTiara } from "@/features/portraits/components/PortraitTiara"
import { StageChest } from "@/features/portraits/components/StageChest"
import { CHARACTERS } from "@/features/portraits/constants/characters.constants"
import { FULL_NAMES } from "@/features/portraits/constants/full-names.constants"
import { HELD, HOLDING } from "@/features/portraits/constants/held.constants"
import {
  CLOSE_UPS,
  HALF_BODIES,
  SIGNATURE_TRICKS
} from "@/features/portraits/constants/signature-tricks.constants"
import { halfSmile } from "@/features/portraits/helpers/half-smile"
import { stern } from "@/features/portraits/helpers/stern"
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
  chest: ({ clothes, skin, ...props }) => {
    if (clothes === "kaftan") return <KaftanChest {...props} />
    if (clothes === "gown") return <GownChest {...props} skin={skin} />
    if (clothes === "stage") return <StageChest {...props} />
    return clothes === "gala" && <GalaChest {...props} skin={skin} />
  },
  cloak: ({ clothes, ...props }) => clothes === "kaftan" && <KaftanCloak {...props} />,
  headwear: (props) => <PortraitCostumeHat {...props} />,
  traits: {
    "fatih-sultan-mehmet": {
      hat: <PortraitSultanTurban />,
      cloth: (props) => <PortraitBrocade {...props} />,
      mimic: stern,
      // Thin, and its ends hang down like a crescent.
      mustache:
        "M200 231C184 227 161 233 155 269C167 249 184 241 200 242C216 241 233 249 245 269C239 233 216 227 200 231Z"
    },
    "zeki-muren": {
      ownHair: <PortraitCoiffure />,
      eyeShadow: ["#f6bd9b", "#e2a288"]
    },
    "bulent-ersoy": {
      ownHair: <PortraitBouffant />,
      eyeShadow: ["#35c4b5", "#ffd34d"],
      lips: "#e2413f",
      cloth: (props) => <PortraitPolkaDots {...props} />
    },
    "mona-lisa": {
      cloth: (props) => <PortraitPleats {...props} />,
      mimic: halfSmile
    },
    picasso: { hat: <PortraitLeaningCap /> },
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
