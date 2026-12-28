import { useSearch } from "@tanstack/react-router"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it } from "vitest"

import { OpenIdButton } from "@/features/portraits/components/OpenIdButton"
import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import * as m from "@/paraglide/messages.js"
import { renderWithProviders } from "@/test/render"

function Page() {
  const { p } = useSearch({ strict: false })
  return (
    <>
      <OpenIdButton />
      <output>{p}</output>
    </>
  )
}

it("opens the portrait of an ID that somebody sent, and says when there is none", async () => {
  const user = userEvent.setup()
  const sent = encodePortrait({ ...DEFAULT_PORTRAIT, headwear: "fez" })
  renderWithProviders(<Page />, { route: { path: "/{-$lang}" }, initialPath: "/" })

  await user.click(await screen.findByRole("button", { name: m.open_id_label() }))
  const field = await screen.findByRole("textbox", { name: m.open_id_message() })
  await user.type(field, "barbi{Enter}")
  expect(field).toHaveAccessibleDescription(m.open_id_failed())
  expect(screen.getAllByRole("status")[0]).toBeEmptyDOMElement()

  await user.clear(field)
  expect(screen.queryByText(m.open_id_failed())).not.toBeInTheDocument()
  await user.type(field, `https://portre.io/tr/?p=${sent}`)
  await user.click(screen.getByRole("button", { name: m.open_id_show() }))
  expect(await screen.findByText(sent)).toBeInTheDocument()
  expect(field).not.toBeInTheDocument()
})
