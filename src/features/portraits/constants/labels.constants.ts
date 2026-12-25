import type {
  PartName,
  Portrait,
  UnavailableReason
} from "@/features/portraits/types/portrait.types"
import * as m from "@/paraglide/messages.js"

// Message functions, not strings: the text is read while rendering, in the reader's language.
type Label = () => string

export const PART_LABELS: Record<PartName, Label> = {
  face: m.part_face,
  skin: m.part_skin,
  hair: m.part_hair,
  hairColor: m.part_hair_color,
  eyes: m.part_eyes,
  eyeColor: m.part_eye_color,
  nose: m.part_nose,
  mouth: m.part_mouth,
  beard: m.part_beard,
  glasses: m.part_glasses,
  clothes: m.part_clothes,
  clothesColor: m.part_clothes_color,
  background: m.part_background,
  headwearColor: m.part_headwear_color,
  earrings: m.part_earrings,
  necklace: m.part_necklace,
  hairpin: m.part_hairpin,
  accessoryColor: m.part_accessory_color,
  headwear: m.part_headwear,
  headphones: m.part_headphones,
  height: m.part_height,
  build: m.part_build,
  bottoms: m.part_bottoms,
  bottomsColor: m.part_bottoms_color,
  shoes: m.part_shoes,
  shoesColor: m.part_shoes_color
}

export const OPTION_LABELS: { [Part in PartName]: Record<Portrait[Part], Label> } = {
  face: { round: m.shape_round, oval: m.shape_oval, square: m.shape_square, heart: m.shape_heart },
  skin: {
    porcelain: m.skin_porcelain,
    peach: m.skin_peach,
    honey: m.skin_honey,
    caramel: m.skin_caramel,
    cocoa: m.skin_cocoa,
    espresso: m.skin_espresso
  },
  hair: {
    short: m.hair_short,
    buzz: m.hair_buzz,
    spiky: m.hair_spiky,
    long: m.hair_long,
    bun: m.hair_bun,
    bob: m.hair_bob,
    bald: m.hair_bald,
    braids: m.hair_braids,
    afro: m.hair_afro,
    ponytail: m.hair_ponytail,
    wavy: m.hair_wavy,
    lowPonytail: m.hair_low_ponytail,
    extraLong: m.hair_extra_long,
    sideSwept: m.hair_side_swept,
    sideBraid: m.hair_side_braid
  },
  hairColor: {
    black: m.color_black,
    brown: m.color_brown,
    copper: m.color_copper,
    lightBrown: m.color_light_brown,
    blonde: m.color_blonde,
    silver: m.color_silver,
    turquoise: m.color_turquoise,
    pink: m.color_pink
  },
  eyes: { round: m.shape_round, lashes: m.eyes_lashes, dot: m.eyes_dot },
  eyeColor: {
    black: m.color_black,
    brown: m.color_brown,
    hazel: m.color_hazel,
    green: m.color_green,
    blue: m.color_blue,
    gray: m.color_gray
  },
  nose: { button: m.nose_button, long: m.nose_long, wide: m.nose_wide },
  mouth: {
    flat: m.mouth_flat,
    smile: m.mouth_smile,
    smirk: m.mouth_smirk,
    grin: m.mouth_grin
  },
  beard: {
    none: m.option_none,
    stubble: m.beard_stubble,
    mustache: m.beard_mustache,
    crescent: m.beard_crescent,
    goatee: m.beard_goatee,
    circle: m.beard_circle,
    balbo: m.beard_balbo,
    braided: m.beard_braided,
    thin: m.beard_thin,
    short: m.beard_short,
    full: m.beard_full,
    long: m.beard_long
  },
  glasses: {
    none: m.option_none,
    round: m.shape_round,
    square: m.shape_square,
    tinted: m.glasses_tinted,
    aviator: m.glasses_aviator,
    sun: m.glasses_sun
  },
  clothes: {
    sleeveless: m.clothes_sleeveless,
    tee: m.clothes_tee,
    striped: m.clothes_striped,
    shirt: m.clothes_shirt,
    overalls: m.clothes_overalls,
    sweater: m.clothes_sweater,
    turtleneck: m.clothes_turtleneck,
    varsity: m.clothes_varsity,
    jacket: m.clothes_jacket,
    suit: m.clothes_suit,
    cape: m.clothes_cape,
    tactical: m.clothes_tactical,
    spySuit: m.clothes_spy_suit,
    sorceress: m.clothes_sorceress,
    ranger: m.clothes_ranger,
    chainmail: m.clothes_chainmail,
    mantle: m.clothes_mantle,
    armor: m.clothes_armor
  },
  clothesColor: {
    turquoise: m.color_turquoise,
    white: m.color_white,
    pink: m.color_pink,
    navy: m.color_navy,
    red: m.color_red,
    yellow: m.color_yellow,
    green: m.color_green,
    black: m.color_black
  },
  background: {
    turquoise: m.color_turquoise,
    cream: m.color_cream,
    pink: m.color_pink,
    yellow: m.color_yellow,
    lilac: m.color_lilac,
    green: m.color_green,
    blue: m.color_blue,
    coral: m.color_coral,
    sky: m.color_light_blue
  },
  headwearColor: {
    yellow: m.color_yellow,
    pink: m.color_pink,
    turquoise: m.color_turquoise,
    cream: m.color_cream,
    lilac: m.color_lilac,
    navy: m.color_navy,
    red: m.color_red,
    black: m.color_black,
    white: m.color_white
  },
  earrings: {
    none: m.option_none,
    stud: m.earrings_stud,
    hoop: m.earrings_hoop,
    drop: m.earrings_drop
  },
  necklace: {
    none: m.option_none,
    pearls: m.necklace_pearls,
    pendant: m.necklace_pendant,
    layered: m.necklace_layered,
    medallion: m.necklace_medallion
  },
  hairpin: {
    none: m.option_none,
    clip: m.hairpin_clip,
    bow: m.hairpin_bow,
    flower: m.hairpin_flower,
    crown: m.hairpin_crown
  },
  accessoryColor: {
    gold: m.color_gold,
    silver: m.color_silver,
    pearl: m.color_pearl,
    red: m.color_red,
    turquoise: m.color_turquoise,
    roseGold: m.color_rose_gold
  },
  headwear: {
    none: m.option_none,
    headscarf: m.headwear_headscarf,
    beanie: m.headwear_beanie,
    cap: m.headwear_cap,
    flatCap: m.headwear_flat_cap,
    bucket: m.headwear_bucket,
    fedora: m.headwear_fedora,
    straw: m.headwear_straw,
    pirate: m.headwear_pirate,
    horned: m.headwear_horned,
    dwarven: m.headwear_dwarven,
    wizard: m.headwear_wizard,
    starry: m.headwear_starry,
    bonnet: m.headwear_bonnet,
    turban: m.headwear_turban,
    fez: m.headwear_fez,
    hood: m.headwear_hood
  },
  headphones: {
    none: m.option_none,
    earbuds: m.headphones_earbuds,
    overEar: m.headphones_over_ear
  },
  height: { short: m.height_short, medium: m.height_medium, tall: m.height_tall },
  build: { slim: m.build_slim, average: m.build_average, broad: m.build_broad },
  bottoms: {
    shorts: m.bottoms_shorts,
    skirt: m.bottoms_skirt,
    longSkirt: m.bottoms_long_skirt,
    trousers: m.bottoms_trousers,
    wideLeg: m.bottoms_wide_leg
  },
  bottomsColor: {
    white: m.color_white,
    beige: m.color_beige,
    pink: m.color_pink,
    red: m.color_red,
    green: m.color_green,
    denim: m.color_denim,
    navy: m.color_navy,
    black: m.color_black
  },
  shoes: {
    sandals: m.shoes_sandals,
    classic: m.shoes_classic,
    sneakers: m.shoes_sneakers,
    highTops: m.shoes_high_tops,
    boots: m.shoes_boots
  },
  shoesColor: {
    white: m.color_white,
    beige: m.color_beige,
    yellow: m.color_yellow,
    pink: m.color_pink,
    red: m.color_red,
    brown: m.color_brown,
    navy: m.color_navy,
    black: m.color_black
  }
}

/** Shown on an option that is grayed out. */
export const UNAVAILABLE_LABELS: Record<UnavailableReason, Label> = {
  headscarf: m.unavailable_headscarf,
  headwear: m.unavailable_headwear,
  overalls: m.unavailable_overalls,
  noHeadwear: m.unavailable_no_headwear,
  noJewelry: m.unavailable_no_jewelry,
  noHair: m.unavailable_no_hair,
  shortHair: m.unavailable_short_hair,
  dotEyes: m.unavailable_dot_eyes
}
