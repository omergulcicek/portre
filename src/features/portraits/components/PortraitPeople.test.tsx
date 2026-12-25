import { useState } from "react"

import { screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeAll, expect, it, vi } from "vitest"

import { PortraitPeople } from "@/features/portraits/components/PortraitPeople"
import { PortraitStudio } from "@/features/portraits/components/PortraitStudio"
import { THEMES } from "@/features/portraits/constants/themes.constants"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"
import { renderWithProviders } from "@/test/render"

// The site loads the ready-made portraits before it opens one.
beforeAll(loadWardrobe)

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

it.each(THEMES)(
  "has one person, or a half or a full row of different ones in $id",
  ({ people }) => {
    expect([1, 3, 6]).toContain(new Set(people.map(({ id }) => id)).size)
  }
)

it("leads from the portrait to the ready-made ones", async () => {
  // The test browser has no layout, and no such method either.
  const scroll = vi.fn()
  Element.prototype.scrollIntoView = scroll
  const user = userEvent.setup()
  renderWithProviders(<Page />)

  await user.click(screen.getByRole("button", { name: "Ready-made" }))

  expect(scroll).toHaveBeenCalledOnce()
  expect(screen.getByRole("heading", { name: "Ready-made portraits" })).toHaveFocus()
})

it("shows a theme of one locale only there", () => {
  renderWithProviders(<PortraitPeople code={undefined} onPick={() => {}} />)

  expect(screen.getAllByRole("radiogroup")).toHaveLength(THEMES.filter(({ only }) => !only).length)
  expect(screen.queryByRole("radio", { name: "Barış Manço" })).not.toBeInTheDocument()
  expect(screen.getByRole("radio", { name: "Girl with a Pearl Earring" })).toBeInTheDocument()
})

it("opens the picked portrait in the studio, with its options selected in the tabs", async () => {
  const user = userEvent.setup()
  renderWithProviders(<Page />)
  expect(option("Face", "Round")).toBeChecked()

  await user.click(screen.getByRole("radio", { name: "Michael Jackson" }))

  expect(option("Face", "Oval")).toBeChecked()
  expect(screen.getByRole("radio", { name: "Michael Jackson" })).toBeChecked()
  expect(screen.getByRole("radio", { name: "Einstein" })).not.toBeChecked()

  await user.click(screen.getByRole("tab", { name: "Hair" }))
  await screen.findByRole("group", { name: "Hair" })
  expect(option("Hair", "Low ponytail")).toBeChecked()
})

it("goes to the next and the previous person with the arrow keys", async () => {
  const user = userEvent.setup()
  renderWithProviders(<Page />)
  const person = (name: string) => screen.getByRole("radio", { name })

  await user.click(person("Michael Jackson"))
  await user.keyboard("{ArrowRight}")
  expect(person("Freddie Mercury")).toBeChecked()
  expect(option("Face", "Square")).toBeChecked()

  await user.keyboard("{ArrowLeft}{ArrowLeft}")
  expect(person("Bob Marley")).toBeChecked()
  expect(person("Bob Marley")).toHaveFocus()
})

it("marks nobody while the ghost shows", () => {
  renderWithProviders(<PortraitPeople code="nobody-here" onPick={() => {}} />)

  expect(screen.queryByRole("radio", { checked: true })).not.toBeInTheDocument()
})

it("has a named group for every series, and one choice for all of them", async () => {
  const user = userEvent.setup()
  renderWithProviders(<Page />)
  const series = within(screen.getByRole("radiogroup", { name: "The Lord of the Rings" }))
  expect(series.getAllByRole("radio")).toHaveLength(6)

  await user.click(screen.getByRole("radio", { name: "Einstein" }))
  await user.click(series.getByRole("radio", { name: "Gandalf" }))

  expect(series.getByRole("radio", { name: "Gandalf" })).toBeChecked()
  expect(screen.getByRole("radio", { name: "Einstein" })).not.toBeChecked()
})

it("shows a costume in the options only while it is worn", async () => {
  const user = userEvent.setup()
  renderWithProviders(<Page />)
  const beards = () => within(screen.getByRole("group", { name: "Beard" })).getAllByRole("radio")
  expect(beards()).toHaveLength(10)

  await user.click(screen.getByRole("radio", { name: "Jack Sparrow" }))
  expect(beards()).toHaveLength(11)
  expect(option("Beard", "Braided beard")).toBeChecked()

  await user.click(option("Beard", "None"))
  expect(beards()).toHaveLength(10)
})

it("shows the ID from the first choice on, and says when it is a ready-made one", async () => {
  const user = userEvent.setup()
  renderWithProviders(<Page />)
  expect(screen.queryByRole("button", { name: "Copy your ID" })).not.toBeInTheDocument()

  await user.click(option("Face", "Oval"))
  expect(screen.getByRole("button", { name: "Copy your ID" })).toBeEnabled()
  expect(screen.getByText("The portrait ID you can use")).toBeInTheDocument()

  await user.click(screen.getByRole("radio", { name: "Einstein" }))
  expect(screen.getByText("Ready-made portrait ID")).toBeInTheDocument()
  expect(screen.getByText("einstein")).toBeInTheDocument()
})
