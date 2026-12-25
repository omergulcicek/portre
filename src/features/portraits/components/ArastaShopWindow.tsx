import { SHOP_COLORS, SHOP_WINDOW } from "@/features/portraits/constants/arasta-shop.constants"

/** The coffee machine at work, and a cup that is still hot. */
export function ArastaShopWindow() {
  return (
    <>
      <rect {...SHOP_WINDOW} fill={SHOP_COLORS.room} />
      <g transform={`translate(${SHOP_WINDOW.x} ${SHOP_WINDOW.y})`}>
        <path d="M27 62V32Q27 29 30 29H57Q60 29 60 32V40H36V57H60V62Z" fill={SHOP_COLORS.machine} />
        <path d="M31 34.5H33M37 34.5H39" stroke={SHOP_COLORS.glass} />
        <path d="M50 40V43.5H44V40" fill={SHOP_COLORS.metal} strokeWidth="1.5" />
        <path className="shop-drip" d="M47 45V47" stroke={SHOP_COLORS.coffee} />
        <path
          className="shop-steam"
          d="M70 43Q67.5 40.5 70 38Q72.5 35.5 70 33"
          fill="none"
          stroke={SHOP_COLORS.steam}
        />
        <path
          className="shop-steam"
          d="M75.5 43Q73 40.5 75.5 38Q78 35.5 75.5 33"
          fill="none"
          stroke={SHOP_COLORS.steam}
        />
        <path d="M42.5 49.5H51.5L50.5 57H43.5Z" fill={SHOP_COLORS.glass} strokeWidth="1.5" />
        <path d="M79 50Q84 49.5 83 53.5Q82 56.5 78 56" fill="none" />
        <path d="M66 47H79.5Q80 60 72.75 60Q65.5 60 66 47Z" fill={SHOP_COLORS.cup} />
        <path d="M64 61H81.5" />
      </g>
      <rect x="8" y="-22" width="112" height="6" fill={SHOP_COLORS.accent} />
    </>
  )
}
