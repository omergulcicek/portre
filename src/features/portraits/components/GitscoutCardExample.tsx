import { useState } from "react"
import type { CSSProperties } from "react"

import { cn } from "cn"

import { useOnScreen } from "@/hooks/use-on-screen"

import { Portrait } from "@/features/portraits/components/Portrait"
import { PortraitEffect } from "@/features/portraits/components/PortraitEffect"
import { FRAMES } from "@/features/portraits/constants/frames.constants"
import {
  AUTHOR_CARD,
  CARD_ART,
  CARD_COLORS,
  CARD_MARK,
  CARD_PHOTO,
  CARD_SHADOW
} from "@/features/portraits/constants/gitscout-card.constants"
import { BACKGROUND_COLORS } from "@/features/portraits/constants/palette.constants"
import { cardRatings } from "@/features/portraits/helpers/card-ratings"
import { personPortrait } from "@/features/portraits/helpers/person-portrait"
import { encodePortrait } from "@/features/portraits/helpers/portrait-code"
import { useCardTilt } from "@/features/portraits/hooks/use-card-tilt"
import { useLivePortrait } from "@/features/portraits/hooks/use-live-portrait"
import type { Portrait as PortraitData } from "@/features/portraits/types/portrait.types"
import * as m from "@/paraglide/messages.js"

type GitscoutCardExampleProps = {
  portrait: PortraitData
}

const LABELS = [
  m.places_card_activity,
  m.places_card_impact,
  m.places_card_community,
  m.places_card_reputation,
  m.places_card_consistency,
  m.places_card_experience
]

const AUTHOR_CODE = encodePortrait(personPortrait("Ömer"))

const COLORS = {
  backgroundColor: CARD_COLORS.ground,
  color: CARD_COLORS.ink,
  boxShadow: `0 24px 48px -16px color-mix(in oklab, ${CARD_COLORS.glow} 30%, transparent)`,
  "--card-muted": CARD_COLORS.muted
} as CSSProperties

const { viewX, viewY, viewWidth, viewHeight } = FRAMES.closed
const PHOTO = `${viewX} ${viewY} ${viewWidth} ${viewHeight}`

const { width, height, bleed } = CARD_PHOTO

/** Both layers reach a little past the photo, so nothing around it may cut them there. */
const layer = {
  viewBox: `${-bleed} ${-bleed} ${width + bleed * 2} ${height + bleed}`,
  style: {
    top: `${(-bleed / height) * 100}%`,
    left: `${(-bleed / width) * 100}%`,
    width: `${((width + bleed * 2) / width) * 100}%`
  },
  className: "pointer-events-none absolute max-w-none"
}

/** The gold beside the photo, and all of the card below it. */
const GOLD_BESIDE_PHOTO = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><path d="${CARD_ART.ground}"/></svg>`
)}")`
const PHOTO_HEIGHT = `${(height / width) * 100}cqw`
const GOLD = {
  mask: `${GOLD_BESIDE_PHOTO} top / 100% ${PHOTO_HEIGHT} no-repeat, linear-gradient(#000 0 0) bottom / 100% calc(100% - ${PHOTO_HEIGHT}) no-repeat`
}

/** The medium card of gitscout.io (SkylineCardMedium.tsx there), in gold and without a flag. It is the visitor's, or
    the author's while the author's portrait is chosen. */
export function GitscoutCardExample({ portrait }: GitscoutCardExampleProps) {
  const card = useCardTilt<HTMLDivElement>()
  const code = encodePortrait(portrait)
  const { name, rating, stats } =
    code === AUTHOR_CODE ? AUTHOR_CARD : { name: m.places_you(), ...cardRatings(code) }
  // Like PlacePortrait, but the card draws the effect itself: on its own art, not under it.
  const { frame, face, press } = useLivePortrait<HTMLDivElement>({ portrait, copies: 0 })
  const { effect, ...expression } = face
  const onScreen = useOnScreen(card)
  // The browser fetches a font as soon as a text uses it, on the screen or not.
  const [seen, setSeen] = useState(false)
  if (onScreen && !seen) setSeen(true)

  return (
    <div ref={card} aria-hidden className="card-tilt @container flex flex-1">
      <div
        style={COLORS}
        className={cn(
          "card-tilt-inner relative flex w-full flex-col rounded-[18px]",
          seen && "font-card"
        )}
      >
        <div style={{ aspectRatio: `${width} / ${height}` }} className="relative w-full shrink-0">
          <svg {...layer}>
            <path d={CARD_ART.folds} fill={CARD_COLORS.fold} />
          </svg>
          <div
            ref={frame}
            {...press}
            style={{ backgroundColor: BACKGROUND_COLORS[portrait.background] }}
            className="absolute inset-x-0 top-0 h-[97%] cursor-pointer touch-manipulation overflow-hidden rounded-t-[18px] select-none [-webkit-touch-callout:none]"
          >
            <Portrait
              bare
              portrait={portrait}
              {...expression}
              animated={onScreen}
              className="block w-full"
            />
          </div>
          <svg {...layer}>
            {CARD_SHADOW.map((stroke) => (
              <path
                key={stroke}
                d={CARD_ART.relief}
                fill="none"
                stroke={CARD_COLORS.shadow}
                strokeOpacity={0.12}
                strokeWidth={stroke}
              />
            ))}
            <path d={CARD_ART.ground} fill={CARD_COLORS.ground} />
            <path d={CARD_ART.edges} fill={CARD_COLORS.edge} />
            <path d={CARD_ART.halo} fill={CARD_COLORS.edge} />
            <path d={CARD_ART.mascot} fill={CARD_COLORS.ink} />
          </svg>
        </div>

        {/* Only on the gold: under the texts, and never on the photo. */}
        <div
          style={GOLD}
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[18px]"
        >
          <div className="card-light card-shine absolute inset-0" />
          <div
            className={cn("card-light card-glare absolute inset-0", seen && "card-glare-sweep")}
          />
        </div>

        <div className="pointer-events-none absolute top-[1.4%] left-[3.33%] flex flex-col font-bold">
          <span className="text-[13cqw] leading-[0.95] tracking-[-0.04em]">{rating}</span>
          <span translate="no" className="mt-[0.9cqw] text-[5.6cqw] leading-none">
            FRONTEND
          </span>
        </div>

        <div className="pointer-events-none relative flex flex-1 flex-col px-3 pt-1.5 pb-2.5 @min-[195px]:px-3.5">
          <div className="flex items-center gap-1 text-[13px] leading-4.75 font-bold @min-[195px]:text-[15px]">
            <span className="truncate">{name}</span>
            <svg viewBox="0 0 24 24" className="size-3.25 shrink-0">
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
          <div className="mt-2 grid grid-cols-3 gap-x-1 gap-y-1.5 @min-[195px]:grid-cols-6">
            {LABELS.map((label, index) => (
              <div key={label()} className="flex flex-col items-center">
                <span className="text-base leading-4.5 font-bold">{stats[index]}</span>
                <span className="text-[10.5px] leading-2.75 font-medium tracking-wide text-(--card-muted)">
                  {label()}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-[10.5px] leading-3">
            <span className="truncate font-semibold">{m.places_card_role()}</span>
            <svg viewBox="0 0 6 6" className="size-2.5 shrink-0 text-(--card-muted)">
              <path d={CARD_MARK} fill="currentColor" fillRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* As large as the portrait, with its grid, and free to reach past the photo. */}
        <svg
          viewBox={PHOTO}
          className="pointer-events-none absolute inset-x-0 top-0 aspect-square w-full overflow-visible"
        >
          <PortraitEffect effect={effect} />
        </svg>
      </div>
    </div>
  )
}
