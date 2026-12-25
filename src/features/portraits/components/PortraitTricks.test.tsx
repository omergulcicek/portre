import { act, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { PortraitStudio } from "@/features/portraits/components/PortraitStudio"
import { DEFAULT_PORTRAIT, encodePortrait } from "@/features/portraits/helpers/portrait-code"
import { renderWithProviders } from "@/test/render"

// Loaded up front, so the first trick starts at once.
import "@/features/portraits/helpers/trick-player"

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
    <PortraitStudio code={encodePortrait(portrait)} onCodeChange={() => {}} />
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
