import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"

import { PortraitShareImage } from "@/features/portraits/components/PortraitShareImage"
import { DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { svgToPng } from "@/server/svg-to-png.server"

const draw = (domain?: string) =>
  svgToPng(renderToStaticMarkup(<PortraitShareImage portrait={DEFAULT_PORTRAIT} domain={domain} />))

it("draws a 1200 x 630 PNG, also for several visitors at once", async () => {
  const [png, same] = await Promise.all([draw(), draw()])

  const header = new DataView(png.buffer, png.byteOffset)
  expect(String.fromCharCode(...png.slice(1, 4))).toBe("PNG")
  expect([header.getUint32(16), header.getUint32(20)]).toEqual([1200, 630])
  expect(same).toEqual(png)
})

it("writes the domain with the font it brings along", async () => {
  expect(await draw("example.com")).not.toEqual(await draw())
})
