import { rm } from "node:fs/promises"
import { gzipSync } from "node:zlib"

import { build } from "vite"
import type { Plugin, Rolldown } from "vite"

import { ENTRIES, isPeer, SHARED, wardrobe, WARDROBES } from "./vite.config.ts"

/** Everything that one entry loads for an avatar of your own, compressed, in KB. */
const LIMIT = 54

const outDir = `${import.meta.dirname}/dist`

async function bundle(input: Record<string, string>, source: Plugin, folder = outDir) {
  const result = (await build({
    ...SHARED,
    plugins: [source, ...SHARED.plugins],
    configFile: false,
    logLevel: "warn",
    build: {
      outDir: folder,
      emptyOutDir: false,
      target: "es2022",
      modulePreload: false,
      rolldownOptions: {
        input,
        external: isPeer,
        preserveEntrySignatures: "strict",
        output: {
          entryFileNames: "[name].js",
          chunkFileNames: "[name].js",
          // Without it, Next.js runs the component on the server only.
          postBanner: ({ name }) => (name === "react" ? '"use client";' : "")
        }
      }
    }
  })) as Rolldown.RolldownOutput
  return result.output.filter((file) => file.type === "chunk")
}

type Chunks = Rolldown.OutputChunk[]

/** The file and all that it can not start without. */
function filesOf(name: string, chunks: Chunks) {
  const files = new Set([name])
  for (const file of files) {
    chunks.find(({ fileName }) => fileName === file)?.imports.forEach((next) => files.add(next))
  }
  return chunks.filter(({ fileName }) => files.has(fileName))
}

const sizeOf = (chunks: Chunks) =>
  chunks.reduce((size, { code }) => size + gzipSync(code).length, 0) / 1024

await rm(outDir, { recursive: true, force: true })
const chunks = await bundle(
  {
    ...ENTRIES,
    "wardrobe-lazy": WARDROBES.lazy,
    "wardrobe-packed": WARDROBES.packed
  },
  wardrobe()
)
// For a CDN: a small file at the address of the package, and all that it loads, see src/cdn.ts.
await bundle({ cdn: `${import.meta.dirname}/src/cdn.ts` }, wardrobe())
const cdn = await bundle({ index: ENTRIES.index }, wardrobe(WARDROBES.lazy), `${outDir}/cdn`)

const extra = "wardrobe.constants.js"
const powers = "trick-stage.js"
const large: string[] = []
for (const name of [...Object.keys(ENTRIES), "cdn"]) {
  const all = name === "cdn" ? cdn : chunks
  const files = filesOf(name === "cdn" ? "index.js" : `${name}.js`, all)
  const size = sizeOf(files)
  if (size > LIMIT) large.push(name)
  const added = (file: string, before: Chunks) => {
    if (!all.some((each) => each.fileName === file)) throw new Error(`${file} is gone`)
    if (name !== "svg" && files.some((each) => each.fileName === file))
      throw new Error(`${name} loads ${file} for everybody`)
    return filesOf(file, all).filter((each) => !before.includes(each))
  }
  const characters = added(extra, files)
  const stage = added(powers, [...files, ...characters])
  console.warn(
    `${name.padEnd(6)} ${size.toFixed(1)} KB gzip, characters +${sizeOf(characters).toFixed(1)}, powers +${sizeOf(stage).toFixed(1)}`
  )
}
for (const { fileName, code } of chunks.filter((each) => each.fileName.startsWith("trick")))
  console.warn(`  ${fileName} ${(gzipSync(code).length / 1024).toFixed(1)} KB`)
if (large.length > 0) throw new Error(`Over ${LIMIT} KB: ${large.join(", ")}`)
