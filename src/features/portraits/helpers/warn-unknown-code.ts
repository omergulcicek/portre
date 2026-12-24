const warned = new Set<string>()

/** Tells the developer once for every code, however often it is drawn. Silent in production. */
export function warnUnknownCode(code: string) {
  if (!import.meta.env.DEV || warned.has(code)) return
  warned.add(code)
  console.warn(
    `[portre] "${code}" is not a portrait code, so <Portre /> shows a ghost. Copy the code after "?p=" from the address of a portrait.`
  )
}
