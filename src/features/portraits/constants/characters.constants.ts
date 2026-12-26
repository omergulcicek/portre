/**
 * The ready-made portraits, each with a name that works as an id: `<Portre id="bob-marley" />`. The code
 * behind a name can change, and everybody who uses the name gets the new drawing. The names are public:
 * never rename or remove one that is published, or it turns into a ghost.
 */
export const CHARACTERS = {
  "baris-manco": "a11b0111307006010200101413",
  "zeki-muren": "a0120212047236140200000433",
  "fatih-sultan-mehmet": "a312111180i4100002501220435",
  "cem-karaca": "a01c01128257760002000004037",
  "turkan-soray": "a11c02100004262002000013424",
  "bulent-ersoy": "a129021000k6160002003023622",
  "bob-marley": "a13a01125085150002103014",
  "michael-jackson": "a30901100077370002b02010727",
  "freddie-mercury": "a222011120005600020030001",
  einstein: "a01351122046060002000000225",
  tesla: "a10201412097160002001210727",
  "steve-jobs": "a1115111115786000200221",
  "van-gogh": "a31221318076560002a01000635",
  "mona-lisa": "a11b111100j5160002002003525",
  "girl-with-a-pearl-earring": "a10012500071643000400013625",
  "frida-kahlo": "a12702100044463435001113535",
  "leonardo-da-vinci": "a11d51118074850002901003435",
  picasso: "a11151120086310002900121215",
  gandalf: "a11d514180f0860002e00200231",
  legolas: "a30d41410075560002001210235",
  aragorn: "a11c115170d5060301001200735",
  gimli: "a21c211280e1480002g00120735",
  galadriel: "a10c4240000036004100021312",
  "harry-potter": "a10301300197160002000010727",
  hermione: "a30c32100097260002000012727",
  ron: "a10221410044860002003210225",
  dumbledore: "a11d51418156330002f00213627",
  thor: "a21b414170c4860002003220737",
  "jack-sparrow": "a12a1111a070052002c02010235",
  "black-widow": "a30c223000g7560002002110737",
  "scarlet-witch": "a30d221000h4060002002010737",
  "tony-stark": "a11201119597160002002000727",
  "doctor-strange": "a112014150a4560102001210636",
  loki: "a10b013100a5380002d02210737"
} as const satisfies Record<string, string>

export type CharacterId = keyof typeof CHARACTERS
