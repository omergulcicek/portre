import { SHOP_COLORS } from "@/features/portraits/constants/arasta-shop.constants"

/** Sits on the sign, wags its tail and hops when somebody comes near. */
export function ArastaShopCat() {
  return (
    <g transform="translate(160 -152)">
      <g className="shop-cat pointer-events-auto">
        <g className="shop-cat-tail">
          <path d="M12-3Q26-5 23-19" fill="none" strokeWidth="8" />
          <path d="M11-3Q26-5 23-19" fill="none" stroke={SHOP_COLORS.cat} strokeWidth="4" />
        </g>
        <path d="M-12 0Q-14-22 0-22Q14-22 12 0Z" fill={SHOP_COLORS.cat} />
        <path d="M-5 0V-5M5 0V-5" />
        <path d="M-14-40L-6-34H6L14-40V-25Q14-15 0-15Q-14-15-14-25Z" fill={SHOP_COLORS.cat} />
        <path d="M-2-23H2L0-20.5Z" fill={SHOP_COLORS.nose} strokeWidth="1" />
        <g className="shop-cat-eyes" fill={SHOP_COLORS.ink} stroke="none">
          <circle cx="-6" cy="-27" r="2.2" />
          <circle cx="6" cy="-27" r="2.2" />
        </g>
      </g>
    </g>
  )
}
