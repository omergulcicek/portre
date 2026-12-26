import { act, fireEvent, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeAll, beforeEach, expect, it, vi } from "vitest"

import { PortraitStudio } from "@/features/portraits/components/PortraitStudio"
import { Portre } from "@/features/portraits/components/Portre"
import {
  decodePortrait,
  DEFAULT_PORTRAIT,
  encodePortrait
} from "@/features/portraits/helpers/portrait-code"
import { portraitId } from "@/features/portraits/helpers/portrait-id"
import { loadWardrobe } from "@/features/portraits/helpers/wardrobe"
import { renderWithProviders } from "@/test/render"

// Loaded up front, so the first trick starts at once.
import "@/features/portraits/helpers/trick-stage"

// The site loads the ready-made portraits before it opens one.
beforeAll(loadWardrobe)

let clock = 0
let waiting = new Map<number, FrameRequestCallback>()

/** Moves the animation frames on, 50 ms each. */
async function pass(time: number) {
  await act(async () => {
    for (let passed = 0; passed < time; passed += 50) {
      clock += 50
      const now = waiting
      waiting = new Map()
      now.forEach((callback) => callback(clock))
    }
  })
}

beforeEach(() => {
  let id = 0
  clock = 0
  waiting = new Map()
  vi.spyOn(performance, "now").mockImplementation(() => clock)
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    waiting.set(++id, callback)
    return id
  })
  vi.stubGlobal("cancelAnimationFrame", (key: number) => waiting.delete(key))
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

const stage = () => screen.getByRole("button", { name: "Your portrait" })
const prop = (name: string) => stage().querySelector(`[data-prop="${name}"]`)
const character = () => stage().querySelector<SVGElement>(".portrait-character")

async function open(portrait = DEFAULT_PORTRAIT) {
  const clicks = userEvent.setup()
  const view = renderWithProviders(
    <PortraitStudio code={portraitId(portrait)} onCodeChange={() => {}} />
  )
  await clicks.click(screen.getByRole("tab", { name: "Body" }))
  const showOff = async () => {
    await clicks.click(screen.getByRole("button", { name: "Show off" }))
    await act(() => vi.dynamicImportSettled())
    await pass(100)
  }
  return { ...view, clicks, showOff }
}

it("shows the button only next to the full body", async () => {
  const { clicks } = await open()
  expect(screen.getByRole("button", { name: "Show off" })).toBeInTheDocument()
  await clicks.click(screen.getByRole("tab", { name: "Hair" }))
  expect(screen.queryByRole("button", { name: "Show off" })).not.toBeInTheDocument()
})

it("plays the trick of the outfit and ends on its own, with nothing left behind", async () => {
  const { showOff } = await open()
  await showOff()
  expect(prop("ball")).toBeInTheDocument()
  expect(character()?.style.translate).not.toBe("")
  await pass(5000)
  expect(prop("ball")).not.toBeInTheDocument()
  expect(character()?.style.translate).toBe("")
  expect(character()?.style.transformOrigin).not.toBe("")
})

it.each(["the button", "the character"])("goes on to the next trick with %s", async (where) => {
  const { clicks, showOff } = await open()
  await showOff()
  await pass(500)
  if (where === "the button") await showOff()
  else {
    await clicks.click(stage())
    await act(() => vi.dynamicImportSettled())
  }
  expect(prop("ball")).toBeInTheDocument()
  await pass(400)
  expect(prop("ball")).not.toBeInTheDocument()
  expect(character()?.style.translate).not.toBe("")
})

it("ends when another tab opens", async () => {
  const { clicks, showOff } = await open()
  await showOff()
  await clicks.click(screen.getByRole("tab", { name: "Hair" }))
  await clicks.click(screen.getByRole("tab", { name: "Body" }))
  await pass(200)
  expect(prop("ball")).not.toBeInTheDocument()
  expect(character()?.style.translate).toBe("")
})

it("goes on while the options change", async () => {
  const { rerender, showOff } = await open()
  await showOff()
  rerender(
    <PortraitStudio
      code={encodePortrait({ ...DEFAULT_PORTRAIT, bottoms: "skirt" })}
      onCodeChange={() => {}}
    />
  )
  await pass(300)
  expect(prop("ball")).toBeInTheDocument()
  expect(stage().querySelector<SVGElement>(".portrait-skirt")?.style.scale).not.toBe("")
})

it("neither jumps nor turns for visitors who asked for less motion", async () => {
  const { showOff } = await open()
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query) => ({ matches: query.includes("reduce"), media: query }) as MediaQueryList
  )
  await showOff()
  for (let time = 0; time < 5000; time += 250) {
    const turned = character()?.style.rotate ?? ""
    expect(["", "0deg", "0.00deg"]).toContain(turned)
    await pass(250)
  }
})

/** Holds the portrait down for a moment. The timers of the test are real. */
async function hold() {
  fireEvent.pointerDown(stage(), { isPrimary: true, button: 0 })
  await act(() => new Promise((done) => setTimeout(done, 1200)))
  await act(() => vi.dynamicImportSettled())
  fireEvent.pointerUp(stage())
  fireEvent.click(stage(), { detail: 1 })
}

it("shows the power of a character that is held down, and goes back to the bust", async () => {
  renderWithProviders(<PortraitStudio code="legolas" onCodeChange={() => {}} />)
  await hold()
  await pass(100)
  expect(prop("arrow")).toBeInTheDocument()
  await pass(5200)
  expect(prop("arrow")).not.toBeInTheDocument()
  expect(character()?.style.translate).toBe("")
})

it("plays the trick of its own from the button, and goes back to the bust", async () => {
  const clicks = userEvent.setup()
  renderWithProviders(<PortraitStudio code="legolas" onCodeChange={() => {}} />)
  // The first one is next to the small portrait of a scrolled phone, the second one below the portrait.
  const [small, large] = screen.getAllByRole("button", { name: "Play the animation" })
  expect(small).toBeInTheDocument()
  await clicks.click(large ?? document.body)
  await act(() => new Promise((done) => setTimeout(done, 800)))
  await act(() => vi.dynamicImportSettled())
  await pass(100)
  expect(prop("arrow")).toBeInTheDocument()
  await pass(5200)
  expect(prop("arrow")).not.toBeInTheDocument()
})

it.each([
  ["thor", "Play the animation", "Show off"],
  ["leonardo-da-vinci", "Show off", "Play the animation"],
  [portraitId(DEFAULT_PORTRAIT), "Show off", "Play the animation"]
])("has one button for the tricks of %s", async (code, shown, missing) => {
  await open(decodePortrait(code) ?? DEFAULT_PORTRAIT)
  expect(screen.getAllByRole("button", { name: shown })).not.toHaveLength(0)
  expect(screen.queryByRole("button", { name: missing })).not.toBeInTheDocument()
})

it("has no power for anybody else", async () => {
  renderWithProviders(<PortraitStudio code="leonardo-da-vinci" onCodeChange={() => {}} />)
  await hold()
  await pass(100)
  expect(stage().querySelector("[data-prop]")).not.toBeInTheDocument()
})

it("does the trick of its own when a full body is clicked", async () => {
  const { clicks } = await open(decodePortrait("thor") ?? DEFAULT_PORTRAIT)
  await clicks.click(stage())
  await act(() => vi.dynamicImportSettled())
  await pass(100)
  expect(prop("bolt")).toBeInTheDocument()
})

it("shows the power of an avatar on a page in the place it has", async () => {
  const { container } = renderWithProviders(<Portre id="legolas" title="Your portrait" />)
  const avatar = container.querySelector("svg")
  await hold()
  await pass(100)
  expect(container.querySelector('[data-prop="arrow"]')).toBeInTheDocument()
  expect(stage().parentElement).toHaveStyle({ width: "160px", height: "160px" })
  await pass(5200)
  expect(container.querySelector('[data-prop="arrow"]')).not.toBeInTheDocument()
  expect(container.querySelector("svg")).toBe(avatar)
})

it("ends when another character comes, who does not go on with it", async () => {
  const studio = (code: string) => <PortraitStudio code={code} onCodeChange={() => {}} />
  const { rerender } = renderWithProviders(studio("legolas"))
  await hold()
  await pass(500)
  expect(prop("arrow")).toBeInTheDocument()

  rerender(studio("gandalf"))
  expect(stage().querySelector("[data-prop]")).not.toBeInTheDocument()
  await pass(400)
  expect(stage().querySelector("[data-prop]")).not.toBeInTheDocument()
  expect(character()?.style.translate).toBe("")
})

it("does not start for another character who comes while it is held", async () => {
  const studio = (code: string) => <PortraitStudio code={code} onCodeChange={() => {}} />
  const { rerender } = renderWithProviders(studio("legolas"))
  fireEvent.pointerDown(stage(), { isPrimary: true, button: 0 })
  await act(() => new Promise((done) => setTimeout(done, 600)))
  rerender(studio("gandalf"))
  await act(() => new Promise((done) => setTimeout(done, 900)))
  await pass(300)
  expect(stage().querySelector("[data-prop]")).not.toBeInTheDocument()
})
