import type { CSSProperties } from "react"

import { useOnScreen } from "@/hooks/use-on-screen"

import { ArastaCloud } from "@/features/portraits/components/ArastaCloud"
import { ArastaShopBack } from "@/features/portraits/components/ArastaShopBack"
import { Portrait } from "@/features/portraits/components/Portrait"
import {
  SHOP_COLORS,
  SHOP_LINE,
  SHOP_OWNER,
  SHOP_VIEW
} from "@/features/portraits/constants/arasta-shop.constants"
import { useLivePortrait } from "@/features/portraits/hooks/use-live-portrait"
import type { Portrait as PortraitData } from "@/features/portraits/types/portrait.types"

type ArastaShopExampleProps = {
  portrait: PortraitData
}

type Box = { x: number; y: number; width: number; height: number }

/** Where a box of the drawing lies in another one, for the HTML on top of it. */
const within = (box: Box, outer: Box): CSSProperties => ({
  left: `${((box.x - outer.x) / outer.width) * 100}%`,
  top: `${((box.y - outer.y) / outer.height) * 100}%`,
  width: `${(box.width / outer.width) * 100}%`,
  height: `${(box.height / outer.height) * 100}%`
})

const OWNER = within(SHOP_OWNER, SHOP_VIEW)

/**
 * A shop of Arasta, drawn and moved like the ones in its repo. Once it is well on the screen the door
 * opens and the owner comes out and waves: the whole of the visitor's portrait, as tall and as
 * wide as it is on a street there.
 */
export function ArastaShopExample({ portrait }: ArastaShopExampleProps) {
  const { frame, face, press } = useLivePortrait<HTMLDivElement>({ portrait, copies: 0 })
  const onScreen = useOnScreen(frame, "-20% 0px")

  return (
    <div
      aria-hidden
      data-open={onScreen || undefined}
      style={{ backgroundColor: SHOP_COLORS.sky }}
      className="shop relative flex flex-1 flex-col justify-end overflow-hidden rounded-[18px]"
    >
      <ArastaCloud className="top-[3%] left-[4%] w-[30%]" />
      <ArastaCloud className="top-[7%] right-[6%] w-[24%] [animation-delay:-14s]" />
      <div
        style={{ aspectRatio: `${SHOP_VIEW.width} / ${SHOP_VIEW.height}` }}
        className="relative w-full"
      >
        <svg
          viewBox={`${SHOP_VIEW.x} ${SHOP_VIEW.y} ${SHOP_VIEW.width} ${SHOP_VIEW.height}`}
          {...SHOP_LINE}
          className="pointer-events-none absolute inset-0 size-full"
        >
          <ArastaShopBack />
        </svg>
        <div
          ref={frame}
          {...press}
          style={OWNER}
          className="shop-owner absolute cursor-pointer touch-manipulation select-none [-webkit-touch-callout:none]"
        >
          <Portrait
            bare
            fullBody
            portrait={portrait}
            {...face}
            animated={onScreen}
            className="pointer-events-none block size-full"
          />
        </div>
      </div>
    </div>
  )
}
