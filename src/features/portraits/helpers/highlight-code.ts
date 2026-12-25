type TokenKind = "keyword" | "tag" | "string" | "value" | "plain"

/** A string that is still being typed has no closing quote yet. The value is what is in `={ }`. */
const TOKENS =
  /("[^"\n]*"?|\b(?:import|from)\b|\b(?:Portre|portre-avatar|script|template)\b|(?<==\{)\w+)/

function kindOf(token: string): TokenKind {
  if (token.startsWith('"')) return "string"
  if (token === "import" || token === "from") return "keyword"
  return /^(?:Portre|portre-avatar|script|template)$/.test(token) ? "tag" : "value"
}

/** The code of `portreCode` in pieces, to color them. Together they are the same text. */
export function highlightCode(code: string): { text: string; kind: TokenKind }[] {
  // Splitting by a group keeps what it matched, at every other place.
  return code
    .split(TOKENS)
    .map((text, index) => ({ text, kind: index % 2 ? kindOf(text) : "plain" }) as const)
}
