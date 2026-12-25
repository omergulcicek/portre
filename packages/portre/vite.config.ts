import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

import { defineConfig } from "vite"
import type { Plugin } from "vite"

const path = (file: string) => fileURLToPath(new URL(file, import.meta.url))

export const ENTRIES = {
  index: path("src/element.tsx"),
  react: path("src/react.ts"),
  vue: path("src/vue.ts"),
  svg: path("src/svg.ts")
}

/** The portraits are React components. In the package they run on Preact, which it brings along. */
const PREACT: Partial<Record<string, string>> = {
  react: import.meta.resolve("preact/compat"),
  "react/jsx-runtime": import.meta.resolve("preact/jsx-runtime"),
  "react/jsx-dev-runtime": import.meta.resolve("preact/jsx-dev-runtime"),
  "react-dom/client": import.meta.resolve("preact/compat/client"),
  "react-dom/server": import.meta.resolve("preact-render-to-string")
}

/** Only the React entry, and the tests, talk to the React of the page. */
export const isPeer = (id: string, importer?: string) =>
  id === "vue" ||
  (id === "react" && (importer === ENTRIES.react || importer?.endsWith(".test.ts") === true))

const preact: Plugin = {
  name: "portre:preact",
  enforce: "pre",
  resolveId(id, importer) {
    const file = PREACT[id]
    if (file && !isPeer(id, importer)) return fileURLToPath(file)
  }
}

/** The class is the only thing the package has instead of tailwind-merge: here nothing overlaps. */
const smallCn: Plugin = {
  name: "portre:cn",
  enforce: "pre",
  resolveId: (id) => (id === "cn" ? path("src/cn.ts") : undefined)
}

/** Where a file finds the ready-made portraits, which only some avatars need. */
export const WARDROBES = {
  lazy: path("../../src/features/portraits/helpers/wardrobe-source.ts"),
  packed: path("src/wardrobe-packed.ts"),
  characters: path("../../src/features/portraits/constants/wardrobe.constants.tsx")
}

/** Without a file it stays an import: package.json gives a browser the lazy one, a server the other. */
export const wardrobe = (file?: string): Plugin => ({
  name: "portre:wardrobe",
  enforce: "pre",
  resolveId(id) {
    if (id.endsWith("/helpers/wardrobe-source")) return file ?? { id: "#wardrobe", external: true }
  }
})

const { version } = JSON.parse(readFileSync(path("package.json"), "utf8")) as { version: string }

/** Vite wraps every `import()` in a loader for stylesheets, and no file of the package has one. */
const bareImports: Plugin = {
  name: "portre:bare-imports",
  transform(_, id) {
    if (id === "\0vite/preload-helper.js") return "export const __vitePreload = (load) => load()"
  }
}

const SITE_STYLES = path("../../src/styles/tailwind.css")

/** The portrait animations are the last part of the stylesheet of the site, from this comment on. */
const FIRST_LINE = "/* The live portrait: "

export function portraitStyles() {
  const css = readFileSync(SITE_STYLES, "utf8")
  const start = css.indexOf(FIRST_LINE)
  if (start === -1) throw new Error(`"${FIRST_LINE}" is not in ${SITE_STYLES} anymore`)
  return css.slice(start)
}

const styles: Plugin = {
  name: "portre:styles",
  enforce: "pre",
  transform(code, id) {
    if (id.startsWith(path("src/portre.css"))) return `${code}\n${portraitStyles()}`
  }
}

export const SHARED = {
  root: path("."),
  publicDir: false as const,
  define: { PORTRE_VERSION: JSON.stringify(version) },
  resolve: { alias: { "@": path("../../src") } },
  plugins: [preact, smallCn, styles, bareImports]
}

/** For the tests, which draw like a server. The package itself is built in build.ts. */
export default defineConfig({
  ...SHARED,
  plugins: [...SHARED.plugins, wardrobe(WARDROBES.packed)]
})
