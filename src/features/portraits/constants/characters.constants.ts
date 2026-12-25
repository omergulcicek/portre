/**
 * The ready-made portraits, each with a name that works as an id: `<Portre id="bob-marley" />`. The code
 * behind a name can change, and everybody who uses the name gets the new drawing. The names are public:
 * never rename or remove one that is published, or it turns into a ghost.
 */
export const CHARACTERS = {
  "baris-manco": "a11b01113070060102001",
  "zeki-muren": "a0120212047236140200",
  "nasreddin-hoca": "a0105012b075100002503",
  "cem-karaca": "a01c0112825776000200",
  keloglan: "a01011100034460002003",
  "turkan-soray": "a11c0210000426200200",
  "bob-marley": "a13a01125085150002103",
  "michael-jackson": "a10901100474370002b02",
  "freddie-mercury": "a222011120005600020030001",
  einstein: "a0135112204606000200",
  tesla: "a10201412097160002001",
  "steve-jobs": "a11151111157860002002",
  "van-gogh": "a31221318076560002a01",
  "mona-lisa": "a11b11110005160002002",
  "girl-with-a-pearl-earring": "a1001250007164300040",
  "frida-kahlo": "a12702100044463435001",
  "leonardo-da-vinci": "a11d51118074850002901",
  picasso: "a1115112008636000200",
  gandalf: "a11d514180f0860002e00200231",
  frodo: "a00211400075160302000100215",
  legolas: "a30d41410075560002001210235",
  aragorn: "a11c115170d5060301001200735",
  gimli: "a21c211280e1480002g00120735",
  galadriel: "a10c4240000036004100021312",
  "harry-potter": "a10301300197160002000010727",
  hermione: "a30c32100097260002000012727",
  ron: "a102214100448600020032102",
  dumbledore: "a11d51418156330002f00203627",
  snape: "a10b01010057460002001213727",
  hagrid: "a21c01128077060002000220735",
  thor: "a21b414170c4860002003020737",
  "jack-sparrow": "a12a1111a070052002c02010235",
  "black-widow": "a30c223000g7560002002000737",
  "scarlet-witch": "a30d221000h4060002002000737",
  "tony-stark": "a11201119597160002002000727",
  "doctor-strange": "a112014150a4560102001210635",
  loki: "a10b013100a5380002d02210737"
} as const satisfies Record<string, string>

export type CharacterId = keyof typeof CHARACTERS
