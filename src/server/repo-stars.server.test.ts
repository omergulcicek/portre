import { afterEach, beforeEach, expect, it, vi } from "vitest"

const github = vi.fn<typeof fetch>()
const answer = (status: number, body: unknown = {}) =>
  github.mockResolvedValueOnce(new Response(JSON.stringify(body), { status }))

/** The count is kept in the module, so every test takes a new one. */
const load = async () => (await import("@/server/repo-stars.server")).readRepoStars

beforeEach(() => {
  vi.resetModules()
  vi.useFakeTimers()
  vi.stubGlobal("fetch", github)
})

afterEach(() => {
  github.mockReset()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

it("asks GitHub once in ten minutes", async () => {
  const readRepoStars = await load()
  answer(200, { stargazers_count: 7 })
  expect(await readRepoStars()).toBe(7)
  vi.advanceTimersByTime(9 * 60_000)
  expect(await readRepoStars()).toBe(7)
  expect(github).toHaveBeenCalledTimes(1)
  expect(github.mock.calls[0]?.[0]).toBe("https://api.github.com/repos/omergulcicek/portre")

  vi.advanceTimersByTime(60_000)
  answer(200, { stargazers_count: 8 })
  expect(await readRepoStars()).toBe(8)
})

it("has no count while the repo is private, and finds it once it is public", async () => {
  const readRepoStars = await load()
  const report = vi.spyOn(console, "error")
  answer(404)
  expect(await readRepoStars()).toBeNull()
  expect(report).not.toHaveBeenCalled()

  vi.advanceTimersByTime(10 * 60_000)
  answer(200, { stargazers_count: 1 })
  expect(await readRepoStars()).toBe(1)
})

it("keeps the last count when GitHub does not answer", async () => {
  const readRepoStars = await load()
  vi.spyOn(console, "error").mockImplementation(() => undefined)
  answer(200, { stargazers_count: 7 })
  await readRepoStars()
  vi.advanceTimersByTime(10 * 60_000)
  github.mockRejectedValueOnce(new Error("offline"))
  expect(await readRepoStars()).toBe(7)
})
