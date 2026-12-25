import type { Theme } from "@/features/portraits/types/person.types"
import * as m from "@/paraglide/messages.js"

/** Where the shortcut next to the portrait leads. */
export const PEOPLE_ID = "people"

/**
 * Ready-made portraits to start from. A row has six people: of one theme, or of two next to each other,
 * three and three or five and one. Neighbours have different backgrounds.
 */
export const THEMES: readonly Theme[] = [
  {
    id: "turkey",
    title: m.theme_turkey,
    home: "tr",
    // Anatolian rock first, then the stage and the screen, then the tales.
    people: [
      { name: "Barış Manço", id: "baris-manco" },
      { name: "Cem Karaca", id: "cem-karaca" },
      { name: "Zeki Müren", id: "zeki-muren" },
      { name: "Türkan Şoray", id: "turkan-soray" },
      { name: "Nasreddin Hoca", id: "nasreddin-hoca" },
      { name: "Keloğlan", id: "keloglan" }
    ]
  },
  {
    id: "rings",
    title: m.theme_rings,
    // The fellowship, from the one who leads it, and then the elf queen.
    people: [
      { name: "Gandalf", id: "gandalf" },
      { name: "Aragorn", id: "aragorn" },
      { name: "Legolas", id: "legolas" },
      { name: "Gimli", id: "gimli" },
      { name: "Galadriel", id: "galadriel" }
    ]
  },
  {
    id: "pirates",
    title: m.theme_pirates,
    people: [{ name: "Jack Sparrow", id: "jack-sparrow" }]
  },
  {
    id: "marvel",
    title: m.theme_marvel,
    // As they came into the films.
    people: [
      { name: "Tony Stark", id: "tony-stark" },
      { name: "Black Widow", id: "black-widow" },
      { name: "Thor", id: "thor" },
      { name: "Loki", id: "loki" },
      { name: "Scarlet Witch", id: "scarlet-witch" },
      { name: "Doctor Strange", id: "doctor-strange" }
    ]
  },
  {
    id: "wizards",
    title: m.theme_wizards,
    // The three friends, and then the teachers.
    people: [
      { name: "Harry Potter", id: "harry-potter" },
      { name: "Ron", id: "ron" },
      { name: "Hermione", id: "hermione" },
      { name: "Dumbledore", id: "dumbledore" },
      { name: "Snape", id: "snape" },
      { name: "Hagrid", id: "hagrid" }
    ]
  },
  {
    id: "art",
    title: m.theme_art,
    // Van Gogh opens the row and Picasso closes it, with the others from the oldest to the newest.
    people: [
      { name: "Van Gogh", id: "van-gogh" },
      { name: "Leonardo da Vinci", id: "leonardo-da-vinci" },
      { name: "Mona Lisa", id: "mona-lisa" },
      { name: m.person_pearl_earring, id: "girl-with-a-pearl-earring" },
      { name: "Frida Kahlo", id: "frida-kahlo" },
      { name: "Picasso", id: "picasso" }
    ]
  },
  {
    id: "music",
    title: m.theme_music,
    // From the oldest to the youngest.
    people: [
      { name: "Bob Marley", id: "bob-marley" },
      { name: "Freddie Mercury", id: "freddie-mercury" },
      { name: "Michael Jackson", id: "michael-jackson" }
    ]
  },
  {
    id: "science",
    title: m.theme_science,
    // From the oldest to the youngest.
    people: [
      { name: "Tesla", id: "tesla" },
      { name: "Einstein", id: "einstein" },
      { name: "Steve Jobs", id: "steve-jobs" }
    ]
  }
]

/** Bob Marley, Einstein and Van Gogh by their codes: their names would load all the ready-made ones. */
export const SHORTCUT_FACES = {
  "bob-marley": "a13a01125085150002103",
  einstein: "a0135112204606000200",
  "van-gogh": "a31221318076560002a01"
}
