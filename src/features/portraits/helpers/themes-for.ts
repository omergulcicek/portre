import { THEMES } from "@/features/portraits/constants/themes.constants"
import type { Theme } from "@/features/portraits/types/person.types"
import type { Locale } from "@/paraglide/runtime.js"

/** The people a reader grew up with come first, and those from elsewhere last. */
export function themesFor(locale: Locale): readonly Theme[] {
  return [
    ...THEMES.filter(({ home }) => home === locale),
    ...THEMES.filter(({ home }) => !home),
    ...THEMES.filter(({ home }) => home && home !== locale)
  ]
}
