import { initWasm, Resvg } from "@resvg/resvg-wasm"

import interDomain from "@/assets/fonts/inter-domain.ttf?url&inline"

/**
 * The renderer starts only once per process, and the dev server runs this file again after a change:
 * kept in the module, the second start would fail.
 */
const shared = globalThis as typeof globalThis & { svgRenderer?: Promise<Uint8Array> }

/**
 * Both files are inside the build as data URLs, so no host has to find them on a disk. The renderer is
 * large and loads with the first image. Cloudflare Workers compiles no WebAssembly at run time: there,
 * give `initWasm` the module of a plain `.wasm` import instead.
 */
async function load() {
  const [wasm, font] = await Promise.all([
    import("@resvg/resvg-wasm/index_bg.wasm?url&inline"),
    fetch(interDomain).then((response) => response.arrayBuffer())
  ])
  await initWasm(wasm.default)
  return new Uint8Array(font)
}

/** Draws an SVG at its own size. CSS classes do nothing here, and the only font is Inter for domains. */
export async function svgToPng(svg: string) {
  shared.svgRenderer ??= load()
  const font = await shared.svgRenderer
  const renderer = new Resvg(svg, { font: { fontBuffers: [font], defaultFontFamily: "Inter" } })
  try {
    const image = renderer.render()
    try {
      return image.asPng()
    } finally {
      image.free()
    }
  } finally {
    renderer.free()
  }
}
