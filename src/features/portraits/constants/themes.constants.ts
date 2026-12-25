import type { Theme } from "@/features/portraits/types/person.types"
import * as m from "@/paraglide/messages.js"

/** Where the shortcut next to the portrait leads. */
export const PEOPLE_ID = "people"

/**
 * Ready-made portraits to start from. A theme has six people, one row, or three, and then the next one
 * has three too and shares the row. Neighbours have different backgrounds.
 */
export const THEMES: readonly Theme[] = [
  {
    id: "turkey",
    title: m.theme_turkey,
    only: "tr",
    people: [
      { name: "Barış Manço", id: "baris-manco" },
      { name: "Zeki Müren", id: "zeki-muren" },
      { name: "Nasreddin Hoca", id: "nasreddin-hoca" },
      { name: "Cem Karaca", id: "cem-karaca" },
      { name: "Keloğlan", id: "keloglan" },
      { name: "Türkan Şoray", id: "turkan-soray" }
    ]
  },
  {
    id: "music",
    title: m.theme_music,
    people: [
      { name: "Bob Marley", id: "bob-marley" },
      { name: "Michael Jackson", id: "michael-jackson" },
      { name: "Freddie Mercury", id: "freddie-mercury" }
    ]
  },
  {
    id: "science",
    title: m.theme_science,
    people: [
      { name: "Einstein", id: "einstein" },
      { name: "Tesla", id: "tesla" },
      { name: "Steve Jobs", id: "steve-jobs" }
    ]
  },
  {
    id: "art",
    title: m.theme_art,
    people: [
      { name: "Van Gogh", id: "van-gogh" },
      { name: "Mona Lisa", id: "mona-lisa" },
      { name: m.person_pearl_earring, id: "girl-with-a-pearl-earring" },
      { name: "Frida Kahlo", id: "frida-kahlo" },
      { name: "Leonardo da Vinci", id: "leonardo-da-vinci" },
      { name: "Picasso", id: "picasso" }
    ]
  },
  {
    id: "rings",
    title: m.theme_rings,
    people: [
      { name: "Gandalf", id: "gandalf" },
      { name: "Frodo", id: "frodo" },
      { name: "Legolas", id: "legolas" },
      { name: "Aragorn", id: "aragorn" },
      { name: "Gimli", id: "gimli" },
      { name: "Galadriel", id: "galadriel" }
    ]
  },
  {
    id: "wizards",
    title: m.theme_wizards,
    people: [
      { name: "Harry Potter", id: "harry-potter" },
      { name: "Hermione", id: "hermione" },
      { name: "Ron", id: "ron" },
      { name: "Dumbledore", id: "dumbledore" },
      { name: "Snape", id: "snape" },
      { name: "Hagrid", id: "hagrid" }
    ]
  },
  {
    id: "marvel",
    title: m.theme_marvel,
    people: [
      { name: "Tony Stark", id: "tony-stark" },
      { name: "Black Widow", id: "black-widow" },
      { name: "Thor", id: "thor" },
      { name: "Scarlet Witch", id: "scarlet-witch" },
      { name: "Doctor Strange", id: "doctor-strange" },
      { name: "Loki", id: "loki" }
    ]
  },
  {
    id: "adventure",
    title: m.theme_adventure,
    people: [{ name: "Jack Sparrow", id: "jack-sparrow" }]
  }
]

/** Bob Marley, Einstein and Van Gogh by their codes: their names would load all the ready-made ones. */
export const SHORTCUT_FACES = {
  "bob-marley": "a13a01125085150002103",
  einstein: "a0135112204606000200",
  "van-gogh": "a31221318076560002a01"
}
