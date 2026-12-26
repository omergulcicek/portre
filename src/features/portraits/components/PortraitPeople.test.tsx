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

it.each(THEMES)("has different people in $id, as many as fit in a row", ({ people }) => {
  expect([1, 3, 4, 5, 6]).toContain(new Set(people.map(({ id }) => id)).size)
})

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

it("shows every theme, and translates the names that need it", () => {
  renderWithProviders(<PortraitPeople code={undefined} onPick={() => {}} />)

  expect(screen.getAllByRole("radiogroup")).toHaveLength(THEMES.length)
  expect(screen.getByRole("radio", { name: "Barış Manço" })).toBeInTheDocument()
  expect(screen.getByRole("radio", { name: "Girl with a Pearl Earring" })).toBeInTheDocument()
})

it("opens the picked portrait in the studio, with its options selected in the tabs", async () => {
  const user = userEvent.setup()
  renderWithProviders(<Page />)
  expect(option("Face", "Round")).toBeChecked()

  await user.click(screen.getByRole("radio", { name: "Michael Jackson" }))

  expect(option("Face", "Heart")).toBeChecked()
  expect(screen.getByRole("radio", { name: "Michael Jackson" })).toBeChecked()
  expect(screen.getByRole("radio", { name: "Einstein" })).not.toBeChecked()

  await user.click(screen.getByRole("tab", { name: "Hair" }))
  await screen.findByRole("group", { name: "Hair" })
  expect(option("Hair color", "Black")).toBeChecked()
  // His curls are his own, so the studio does not offer them.
  expect(screen.queryByRole("radio", { name: "Curly" })).not.toBeInTheDocument()
})

it("goes to the next and the previous person with the arrow keys", async () => {
  const user = userEvent.setup()
  renderWithProviders(<Page />)
  const person = (name: string) => screen.getByRole("radio", { name })

  await user.click(person("Freddie Mercury"))
  await user.keyboard("{ArrowRight}")
  expect(person("Michael Jackson")).toBeChecked()
  expect(option("Face", "Heart")).toBeChecked()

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
  expect(series.getAllByRole("radio")).toHaveLength(5)

  await user.click(screen.getByRole("radio", { name: "Einstein" }))
  await user.click(series.getByRole("radio", { name: "Gandalf" }))

  expect(series.getByRole("radio", { name: "Gandalf" })).toBeChecked()
  expect(screen.getByRole("radio", { name: "Einstein" })).not.toBeChecked()
})

it("keeps a costume out of the options, and with its own character", async () => {
  const user = userEvent.setup()
  renderWithProviders(<Page />)
  const all = (part: string) =>
    within(screen.getByRole("group", { name: part })).getAllByRole("radio")
  const beards = all("Beard").length

  await user.click(screen.getByRole("radio", { name: "Jack Sparrow" }))
  expect(all("Beard")).toHaveLength(beards)
  expect(all("Beard").filter((radio) => (radio as HTMLInputElement).checked)).toEqual([])
  expect(option("Face", "Square")).toBeInTheDocument()
  expect(option("Nose", "Long")).toBeChecked()

  // With one change it is somebody else, in plain clothes.
  await user.click(option("Nose", "Wide"))
  expect(option("Beard", "Goatee")).toBeChecked()
  await user.click(screen.getByRole("tab", { name: "Clothes" }))
  await screen.findByRole("group", { name: "Headwear" })
  expect(option("Headwear", "None")).toBeChecked()
})

it("shows the ID from the first choice on, and says when it is a ready-made one", async () => {
  const user = userEvent.setup()
  renderWithProviders(<Page />)
  expect(screen.queryByRole("button", { name: "Copy your ID" })).not.toBeInTheDocument()

  await user.click(option("Face", "Oval"))
  expect(screen.getByRole("button", { name: "Copy your ID" })).toBeEnabled()
  expect(screen.getByText("Your portrait ID")).toBeInTheDocument()

  await user.click(screen.getByRole("radio", { name: "Einstein" }))
  expect(screen.getByText("Ready-made portrait ID")).toBeInTheDocument()
  expect(screen.getByText("einstein")).toBeInTheDocument()
})

it("shows the faces of the ready-made portraits, whatever tab is open, or full bodies on request", async () => {
  const user = userEvent.setup()
  const { container } = renderWithProviders(<Page />)
  const standing = () => container.querySelector("main section button .portrait-leg-left")
  const [toggle] = screen.getAllByRole("button", { name: "Full body" }).slice(-1)
  if (!toggle) throw new Error("There is no button for the full body")

  await user.click(screen.getByRole("tab", { name: "Body" }))
  await vi.waitFor(() => expect(toggle).toHaveAttribute("aria-pressed", "true"))

  await user.click(screen.getByRole("radio", { name: "Michael Jackson" }))
  expect(toggle).toHaveAttribute("aria-pressed", "false")
  await vi.waitFor(() => expect(standing()).not.toBeInTheDocument())

  await user.click(toggle)
  await user.click(screen.getByRole("radio", { name: "Einstein" }))
  expect(toggle).toHaveAttribute("aria-pressed", "true")
  expect(standing()).toBeInTheDocument()

  // Back to the options of the body: they are in the picture again.
  await user.click(toggle)
  expect(toggle).toHaveAttribute("aria-pressed", "false")
  await user.click(option("Height", "Tall"))
  expect(toggle).toHaveAttribute("aria-pressed", "true")
})
