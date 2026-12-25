import { useState } from "react"

import { screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it } from "vitest"

import { PortraitPeople } from "@/features/portraits/components/PortraitPeople"
import { PortraitStudio } from "@/features/portraits/components/PortraitStudio"
import { PEOPLE } from "@/features/portraits/constants/people.constants"
import {
  decodePortrait,
  DEFAULT_PORTRAIT,
  encodePortrait
} from "@/features/portraits/helpers/portrait-code"
import { renderWithProviders } from "@/test/render"

function Page() {
  const [code, setCode] = useState<string>()
  return (
    <PortraitStudio code={code} onCodeChange={setCode}>
      <PortraitPeople code={code} onPick={setCode} />
    </PortraitStudio>
  )
}

const option = (group: string, name: string) =>
  within(screen.getByRole("group", { name: group })).getByRole("radio", { name })

it.each(PEOPLE)("has a valid code for $name", ({ code }) => {
  expect(encodePortrait(decodePortrait(code) ?? DEFAULT_PORTRAIT)).toBe(code)
})

it("gives everyone their own beard", () => {
  const beards = PEOPLE.map(({ name, code }) => [name, decodePortrait(code)?.beard])

  expect(Object.fromEntries(beards)).toEqual({
    Ömer: "short",
    Merve: "none",
    Asya: "none",
    Ender: "short",
    Erkam: "circle",
    FKA: "thin",
    Onuralp: "circle",
    Poyraz: "thin",
    Pınar: "none",
    Gamze: "none",
    Yıldız: "none"
  })
})

it("opens the picked portrait in the studio, with its options selected in the tabs", async () => {
  const user = userEvent.setup()
  renderWithProviders(<Page />)
  expect(option("Face", "Round")).toBeChecked()

  await user.click(screen.getByRole("radio", { name: "Merve" }))

  expect(option("Face", "Oval")).toBeChecked()
  expect(screen.getByRole("radio", { name: "Merve" })).toBeChecked()
  expect(screen.getByRole("radio", { name: "Ömer" })).not.toBeChecked()

  await user.click(screen.getByRole("tab", { name: "Hair" }))
  await screen.findByRole("group", { name: "Hair" })
  expect(option("Hair", "Wavy")).toBeChecked()
})

it("goes to the next and the previous person with the arrow keys", async () => {
  const user = userEvent.setup()
  renderWithProviders(<Page />)
  const person = (name: string) => screen.getByRole("radio", { name })

  await user.click(person("Asya"))
  await user.keyboard("{ArrowRight}")
  expect(person("Merve")).toBeChecked()
  expect(option("Face", "Oval")).toBeChecked()

  await user.keyboard("{ArrowLeft}{ArrowLeft}")
  expect(person("Ömer")).toBeChecked()
  expect(person("Ömer")).toHaveFocus()
})

it("marks nobody while the ghost shows", () => {
  renderWithProviders(<PortraitPeople code="nobody-here" onPick={() => {}} />)

  expect(screen.queryByRole("radio", { checked: true })).not.toBeInTheDocument()
})
