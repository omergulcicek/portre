import { useRef, useState } from "react"
import type { CSSProperties } from "react"

import { cn } from "cn"

import { useOnScreen } from "@/hooks/use-on-screen"

import { PlacePortrait } from "@/features/portraits/components/PlacePortrait"
import {
  CARD_ART,
  CARD_COLORS,
  CARD_MARK,
  CARD_SHADOW
} from "@/features/portraits/constants/gitscout-card.constants"
import type { Portrait } from "@/features/portraits/types/portrait.types"
import * as m from "@/paraglide/messages.js"

type GitscoutCardExampleProps = {
  portrait: Portrait
}

/** The numbers are made up. */
const RATING = 82
const STATS = [
  { label: m.places_card_activity, value: 86 },
  { label: m.places_card_impact, value: 79 },
  { label: m.places_card_community, value: 74 },
  { label: m.places_card_reputation, value: 72 },
  { label: m.places_card_consistency, value: 84 },
  { label: m.places_card_experience, value: 81 }
]

const COLORS = {
  backgroundColor: CARD_COLORS.ground,
  color: CARD_COLORS.ink,
  "--card-muted": CARD_COLORS.muted
} as CSSProperties

/** Both layers reach 10 px past the card, so nothing around it may cut them there. */
const layer = {
  viewBox: "-10 -10 340 500",
  className: "pointer-events-none absolute -top-2.5 -left-2.5 h-125 w-85 max-w-none"
}

/** The full card of gitscout.io (SkylineCard.tsx there), in gold and without a flag. */
export function GitscoutCardExample({ portrait }: GitscoutCardExampleProps) {
  const card = useRef<HTMLDivElement>(null)
  const onScreen = useOnScreen(card)
  // The browser fetches a font as soon as a text uses it, on the screen or not.
  const [seen, setSeen] = useState(false)
  if (onScreen && !seen) setSeen(true)

  return (
    <div
      ref={card}
      aria-hidden
      style={COLORS}
      className={cn(
        "relative mx-auto mt-5 h-120 w-80 shrink-0 rounded-[28px] max-[351px]:[zoom:0.9]",
        seen && "font-card"
      )}
    >
      <svg {...layer}>
        <path d={CARD_ART.folds} fill={CARD_COLORS.fold} />
      </svg>
      <div className="absolute inset-x-0 top-0 overflow-hidden rounded-t-[28px]">
        <PlacePortrait square portrait={portrait} className="aspect-square w-full" />
      </div>
      <svg {...layer}>
        {CARD_SHADOW.map((width) => (
          <path
            key={width}
            d={CARD_ART.relief}
            fill="none"
            stroke={CARD_COLORS.shadow}
            strokeOpacity={0.12}
            strokeWidth={width}
          />
        ))}
        <path d={CARD_ART.ground} fill={CARD_COLORS.ground} />
        <path d={CARD_ART.edges} fill={CARD_COLORS.edge} />
        <path d={CARD_ART.halo} fill={CARD_COLORS.edge} />
        <path d={CARD_ART.mascot} fill={CARD_COLORS.ink} />
      </svg>

      <div className="pointer-events-none absolute top-2.5 left-3 flex flex-col font-bold">
        <span className="relative top-px text-[44px] leading-9.5 tracking-[-0.04em]">{RATING}</span>
        <span translate="no" className="mt-1.25 text-xs leading-3.25 tracking-[0.02em]">
          FRONTEND
        </span>
      </div>

      <div className="absolute inset-x-5.5 top-81.25 bottom-4.75 flex flex-col">
        <div className="flex items-center gap-1.25 text-[21px] leading-6.25 font-bold tracking-[-0.01em]">
          {m.places_you()}
          <svg viewBox="0 0 24 24" className="size-4">
            <path
              fill={CARD_COLORS.verified}
              d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
            />
            <path
              d="m9 12 2 2 4-4"
              fill="none"
              stroke={CARD_COLORS.check}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="mt-0.5 text-[13px] leading-4 text-(--card-muted)">
          @{m.places_card_login()}
        </span>
        <div className="mt-4.25 flex justify-between">
          {STATS.map(({ label, value }) => (
            <div key={value} className="flex flex-col items-center gap-0.5">
              <span className="text-[21px] leading-5.5 font-bold">{value}</span>
              <span className="-mr-[0.06em] text-[10.5px] leading-3.25 font-medium tracking-[0.06em] text-(--card-muted)">
                {label()}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-2.5 text-[12.5px] leading-3.5">
          <span className="font-semibold">{m.places_card_role()}</span>
          <span
            translate="no"
            className="flex items-center gap-1.25 font-medium text-(--card-muted)"
          >
            <svg viewBox="0 0 6 6" className="size-3">
              <path d={CARD_MARK} fill="currentColor" fillRule="evenodd" />
            </svg>
            gitscout.io
          </span>
        </div>
      </div>
    </div>
  )
}
