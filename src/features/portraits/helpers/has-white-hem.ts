import type { Portrait } from "@/features/portraits/types/portrait.types"

/** Whether something white reaches the lower edge, where it would run into a white page. */
export function hasWhiteHem({ headwear, headwearColor, clothes, clothesColor }: Portrait) {
  if (headwear === "hood") return headwearColor === "white"
  return clothesColor === "white" || clothes === "overalls" || clothes === "jacket"
}
