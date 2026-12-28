import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"

/**
 * The size to draw at. Without types it can be anything, such as a text from an address, and what is
 * no size is the usual one: the still drawing and the live one have to agree on it.
 */
export function portreSize(size: unknown) {
  const asked = Number(size)
  return asked > 0 && Number.isFinite(asked) ? asked : DEFAULT_OPTIONS.size
}
