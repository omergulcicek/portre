import { ArastaShopCat } from "@/features/portraits/components/ArastaShopCat"
import { ArastaShopWindow } from "@/features/portraits/components/ArastaShopWindow"
import { SHOP_COLORS, SHOP_VIEW } from "@/features/portraits/constants/arasta-shop.constants"
import * as m from "@/paraglide/messages.js"

const { accent, light } = SHOP_COLORS
const { x, width } = SHOP_VIEW

/** Eight stripes of 24, in turns. */
const AWNING = [0, 1, 2, 3, 4, 5, 6, 7]

/** A shop of Arasta, a café with a tiled roof. */
export function ArastaShopBack() {
  return (
    <>
      <rect x={x} width={width} height="30" fill={SHOP_COLORS.pavement} stroke="none" />
      <path d={`M${x} 0h${width}`} strokeWidth="2.5" />
      <rect y="-224" width="184" height="224" fill={SHOP_COLORS.wall} strokeWidth="2.5" />
      <g transform="translate(0 -224)">
        <path d="M-6 0L12-30H172L190 0Z" fill={accent} />
        <path
          d="M6-20H178M0-10H184M32-30V-20M62-30V-20M92-30V-20M122-30V-20M152-30V-20M17-20V-10M47-20V-10M77-20V-10M107-20V-10M137-20V-10M167-20V-10M32-10V0M62-10V0M92-10V0M122-10V0M152-10V0"
          strokeOpacity="0.35"
        />
        <path d="M38 18L48 8H136L146 18Z" fill={accent} />
        <path d="M44 18H140V60H44Z" fill={SHOP_COLORS.glass} />
        <path d="M76 18V60M108 18V60" />
        <path d="M38 60H146V65H38Z" fill={accent} />
      </g>
      <ArastaShopWindow />
      <rect x="122" y="-84" width="44" height="84" fill={SHOP_COLORS.doorway} />
      <g className="shop-door">
        <rect x="122" y="-84" width="44" height="84" fill={accent} />
        <path d="M128 -8v-30h32v30Z" fill="none" strokeOpacity="0.45" />
        <circle cx="160" cy="-42" r="2" fill={SHOP_COLORS.knob} />
        <path d="M134 -64l10-10l10 10" fill="none" />
        <rect x="125" y="-64" width="38" height="16" rx="2" fill={SHOP_COLORS.open} />
        <text
          x="144"
          y="-52.5"
          fontSize="8.5"
          fill={light}
          stroke="none"
          textAnchor="middle"
          className="font-bold"
        >
          {m.places_shop_open()}
        </text>
      </g>
      <rect
        x="168.5"
        y="-82"
        width="13"
        height="12"
        rx="1.5"
        fill={SHOP_COLORS.address}
        strokeWidth="1.25"
      />
      <rect y="-152" width="184" height="44" fill={accent} strokeWidth="2.5" />
      <g fill={light} stroke="none" textAnchor="middle" className="font-sans font-bold">
        <text x="175" y="-72.8" fontSize="9">
          1
        </text>
        <text x="92" y="-123" fontSize="20" className="font-extrabold">
          {m.places_shop_name()}
        </text>
      </g>
      {AWNING.map((stripe) => (
        <path
          key={stripe}
          d={`M${stripe * 24 - 4} -108h24v9q-12 9-24 0Z`}
          fill={stripe % 2 === 0 ? accent : light}
        />
      ))}
      <ArastaShopCat />
    </>
  )
}
