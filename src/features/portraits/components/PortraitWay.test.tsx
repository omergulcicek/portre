import { render } from "@testing-library/react"
import { beforeAll, expect, it } from "vitest"

import { Portrait } from "@/features/portraits/components/Portrait"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"

beforeAll(loadWardrobe)

const standing = (id: string, fullBody = true) => (
  <Portrait
    portrait={decodePortrait(id) ?? DEFAULT_PORTRAIT}
    frame="open"
    fullBody={fullBody}
    animated
  />
)

it("shows another body at once, with all that it holds and nothing cut off", () => {
  // Tall, and then short.
  const { container, rerender } = render(standing("legolas"))
  rerender(standing("gimli"))
  expect(container.querySelector(".portrait-bust, .portrait-uncut")).toBeNull()

  rerender(standing("gandalf"))
  expect(container.querySelector(".portrait-in-front")).not.toBeEmptyDOMElement()
})

it("already has the long things on the way from a bust to the body", () => {
  const { container, rerender } = render(standing("gandalf", false))
  rerender(standing("gandalf"))

  expect(container.querySelector(".portrait-bust")).toBeInTheDocument()
  expect(container.querySelector(".portrait-in-front")).not.toBeEmptyDOMElement()
})
