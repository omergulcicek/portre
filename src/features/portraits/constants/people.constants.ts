/**
 * Ready-made portraits to start from. The code is what `?p=` holds when that portrait is open.
 * Men, then women, each in the order of the options: from no hair to long hair, then hats from cap to
 * fez. Neighbours have different backgrounds. Put a new portrait in its place, not at the end.
 */
export const PEOPLE = [
  { name: "Erkam", code: "a1100111504302000200" },
  { name: "Poyraz", code: "a0120112604432000200" },
  { name: "Onuralp", code: "a1190111502052000200" },
  { name: "Ender", code: "a1125111727617000220" },
  { name: "FKA", code: "a1120111636741000220" },
  { name: "Ömer", code: "a0121142707755000230" },
  { name: "Asya", code: "a0181110003422003500" },
  { name: "Merve", code: "a10c2210001732210200" },
  { name: "Pınar", code: "a10c1230001702000200" },
  { name: "Gamze", code: "a11d0210001722030100" },
  { name: "Yıldız", code: "a00e1251000742240100" }
] as const satisfies readonly { name: string; code: string }[]
