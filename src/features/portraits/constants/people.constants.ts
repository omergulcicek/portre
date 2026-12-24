/**
 * Ready-made portraits to start from. The code is what `?p=` holds when that portrait is open.
 * Men, then women, each in the order of the options: from no hair to long hair, then hats from cap to
 * fez. Neighbours have different backgrounds. Put a new portrait in its place, not at the end.
 */
export const PEOPLE = [
  { name: "Erkam", code: "b1200111504302000200" },
  { name: "Poyraz", code: "b0120112604432000200" },
  { name: "Onuralp", code: "b1190111502052000200" },
  { name: "Ender", code: "b1125111727617000220" },
  { name: "FKA", code: "b1120111636741000220" },
  { name: "Ömer", code: "b0021142707755000230" },
  { name: "Asya", code: "b01b1110002332001400" },
  { name: "Merve", code: "b10c2210001722210200" },
  { name: "Pınar", code: "b10c1230001702000200" },
  { name: "Gamze", code: "b11d0210001722030100" },
  { name: "Yıldız", code: "b00e1251000742240100" }
] as const satisfies readonly { name: string; code: string }[]
