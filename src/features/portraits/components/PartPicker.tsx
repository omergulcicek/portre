import { useId } from "react"

import { cn } from "cn"

import { Portrait } from "@/features/portraits/components/Portrait"
import { ShoesPreview } from "@/features/portraits/components/ShoesPreview"
import { isCostume } from "@/features/portraits/constants/costumes.constants"
import {
  OPTION_LABELS,
  PART_LABELS,
  UNAVAILABLE_LABELS
} from "@/features/portraits/constants/labels.constants"
import {
  ACCESSORY_COLORS,
  BACKGROUND_COLORS,
  BOTTOMS_COLORS,
  CLOTHES_COLORS,
  EYE_COLORS,
  HAIR_COLORS,
  HEADWEAR_COLORS,
  ownColor,
  SHOES_COLORS,
  SKIN_TONES
} from "@/features/portraits/constants/palette.constants"
import { BODY_PARTS, PARTS } from "@/features/portraits/constants/parts.constants"
import { isHidden } from "@/features/portraits/helpers/is-hidden"
import { whyUnavailable } from "@/features/portraits/helpers/why-unavailable"
import type { PartName, Portrait as PortraitData } from "@/features/portraits/types/portrait.types"

type PartPickerProps = {
  part: PartName
  portrait: PortraitData
  /** Off while the ghost shows: nothing is selected, so the first choice is always a change. */
  chosen?: boolean
  onChange: (portrait: PortraitData) => void
}

const baseTones = (tones: Record<string, { base: string }>) =>
  Object.fromEntries(Object.entries(tones).map(([name, { base }]) => [name, base]))

const SWATCHES: Partial<Record<PartName, Record<string, string>>> = {
  skin: baseTones(SKIN_TONES),
  headwearColor: baseTones(HEADWEAR_COLORS),
  accessoryColor: baseTones(ACCESSORY_COLORS),
  hairColor: HAIR_COLORS,
  eyeColor: EYE_COLORS,
  clothesColor: CLOTHES_COLORS,
  background: BACKGROUND_COLORS,
  bottomsColor: baseTones(BOTTOMS_COLORS),
  shoesColor: baseTones(SHOES_COLORS)
}

/**
 * Colors show as swatches; shapes show the visitor's own portrait wearing that option. An option
 * that would change nothing stays in its place, gray and disabled, so the page never moves.
 */
export function PartPicker({ part, portrait, chosen = true, onChange }: PartPickerProps) {
  const name = useId()
  const swatches = SWATCHES[part]
  const fullBody = (BODY_PARTS as readonly PartName[]).includes(part)
  const labels: Record<string, () => string> = OPTION_LABELS[part]
  // A worn costume comes last, so it moves no other option when it comes and goes.
  const usual = PARTS[part].filter((option) => !isCostume(part, option))
  const costume = PARTS[part].filter(
    (option) => isCostume(part, option) && option === portrait[part]
  )
  const options = [...usual, ...costume].map((option) => ({
    option,
    reason: whyUnavailable(part, { ...portrait, [part]: option })
  }))

  return (
    <fieldset className="group" disabled={options.every(({ reason }) => reason)}>
      <legend className="mb-2 text-sm font-medium group-disabled:opacity-60">
        {PART_LABELS[part]()}
      </legend>
      {/* Five faces in a row, or all colors of a part, at every width: they shrink before they wrap. */}
      <div
        className={cn(
          "grid gap-2",
          swatches && "max-sm:gap-1.5",
          swatches && options.length > 8 && "grid-cols-[repeat(9,minmax(0,2.5rem))]",
          swatches && options.length <= 8 && "grid-cols-[repeat(8,minmax(0,2.5rem))]",
          !swatches &&
            "grid-cols-[repeat(5,minmax(0,4.5rem))] max-sm:gap-1 lg:grid-cols-[repeat(5,minmax(0,5rem))]"
        )}
      >
        {options.map(({ option, reason }) => {
          // A hairstyle takes off headwear that would cover it, and its preview shows that. Disabled
          // options show themselves without the headwear or the overalls too, or they would all look the same.
          const hidden = isHidden(part, { ...portrait, [part]: option })
          const preview = {
            ...portrait,
            ...(option !== portrait[part] && ownColor(part, option)),
            ...(hidden && (fullBody ? { clothes: "tee" as const } : { headwear: "none" as const })),
            [part]: option,
            // With another option it is nobody that has a name.
            character: option === portrait[part] ? portrait.character : undefined
          }
          return (
            <label
              key={option}
              title={reason ? UNAVAILABLE_LABELS[reason]() : labels[option]?.()}
              className="relative cursor-pointer has-disabled:cursor-not-allowed"
            >
              <input
                type="radio"
                name={name}
                // The choice stays in the code, and shows again as soon as it can be seen.
                checked={chosen && !hidden && !reason && portrait[part] === option}
                disabled={reason !== undefined}
                onChange={() => onChange(preview)}
                aria-label={labels[option]?.()}
                aria-description={reason && UNAVAILABLE_LABELS[reason]()}
                // Invisible but as large as the option, so keyboard focus scrolls all of it into view.
                className="peer absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
              />
              {swatches ? (
                <span
                  style={{ backgroundColor: swatches[option] }}
                  className="block aspect-square rounded-full border ring-offset-2 ring-offset-background transition-shadow peer-checked:ring-2 peer-checked:ring-foreground peer-focus-visible:ring-4 peer-focus-visible:ring-ring peer-disabled:opacity-55 peer-disabled:grayscale"
                />
              ) : (
                <span
                  className={cn(
                    "block p-1 transition-shadow peer-checked:ring-2 peer-checked:ring-foreground peer-focus-visible:ring-4 peer-focus-visible:ring-ring peer-disabled:opacity-55 peer-disabled:grayscale",
                    fullBody && part !== "shoes" ? "rounded-2xl" : "rounded-portrait-1"
                  )}
                >
                  {part === "shoes" ? (
                    <ShoesPreview portrait={preview} className="w-full rounded-[22%]" />
                  ) : (
                    <Portrait portrait={preview} fullBody={fullBody} className="w-full" />
                  )}
                </span>
              )}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
