import { rm } from "node:fs/promises"
import { gzipSync } from "node:zlib"

import { build } from "vite"
import type { Rolldown } from "vite"

import config, { ENTRIES, isPeer } from "./vite.config.ts"

/** Everything that one entry loads, compressed. */
const LIMIT = 47 * 1024

const outDir = `${import.meta.dirname}/dist`

async function bundle(input: Record<string, string>) {
  const result = (await build({
    ...config,
    configFile: false,
    logLevel: "warn",
    build: {
      outDir,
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

function sizeOf(name: string, chunks: Rolldown.OutputChunk[]) {
  const files = new Set([name])
  for (const file of files) {
    chunks.find(({ fileName }) => fileName === file)?.imports.forEach((next) => files.add(next))
  }
  return chunks
    .filter(({ fileName }) => files.has(fileName))
    .reduce((size, { code }) => size + gzipSync(code).length, 0)
}

await rm(outDir, { recursive: true, force: true })
const chunks = await bundle(ENTRIES)
// A CDN serves this one at the address of the package, where it could not find a second file.
const alone = await bundle({ cdn: ENTRIES.index })
if (alone.length > 1) throw new Error("The CDN file has to be a single file")

const sizes = [...chunks, ...alone]
  .filter(({ isEntry }) => isEntry)
  .map(({ fileName }) => ({ fileName, size: sizeOf(fileName, [...chunks, ...alone]) }))
for (const { fileName, size } of sizes) {
  console.warn(`${fileName.padEnd(9)} ${(size / 1024).toFixed(1)} KB gzip`)
}
const large = sizes.filter(({ size }) => size > LIMIT).map(({ fileName }) => fileName)
if (large.length > 0) throw new Error(`Over ${LIMIT / 1024} KB: ${large.join(", ")}`)
