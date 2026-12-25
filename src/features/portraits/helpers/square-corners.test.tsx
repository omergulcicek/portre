import { render } from "@testing-library/react"
import { expect, it } from "vitest"

import { PortraitOrGhost } from "@/features/portraits/components/PortraitOrGhost"
import { DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { squareCorners } from "@/features/portraits/helpers/square-corners"

it.each([
  ["a bust", DEFAULT_PORTRAIT, false],
  ["a full body", DEFAULT_PORTRAIT, true],
  ["the ghost", null, false],
  ["the ghost from head to toe", null, true]
])("fills the picture of %s up to the corners", (_, portrait, fullBody) => {
  const { container } = render(<PortraitOrGhost portrait={portrait} fullBody={fullBody} />)
  const svg = container.querySelector("svg")
  if (!svg) throw new Error("Nothing was drawn")
  squareCorners(svg)

  expect(svg.querySelector(".portrait-edge")?.getAttribute("d")).toMatch(/^M\S+ \S+H\S+V\S+H\S+Z$/)
  expect(svg.querySelector(".portrait-ground")).toHaveAttribute("rx", "0")
})
