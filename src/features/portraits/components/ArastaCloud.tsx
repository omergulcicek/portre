import { cn } from "cn"

import { SHOP_COLORS } from "@/features/portraits/constants/arasta-shop.constants"

type ArastaCloudProps = {
  className?: string
}

export function ArastaCloud({ className }: ArastaCloudProps) {
  return (
    <svg
      viewBox="-42 -20 80 34"
      fill={SHOP_COLORS.cloud}
      className={cn("shop-cloud pointer-events-none absolute", className)}
    >
      <path d="M-30 12C-44 12-44-5-30-5C-28-18-9-22-2-12C8-20 24-13 23-2C38-4 39 12 26 12Z" />
    </svg>
  )
}
