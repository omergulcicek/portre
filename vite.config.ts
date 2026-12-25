import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import { paraglideVitePlugin } from "@inlang/paraglide-js"
import babel from "@rolldown/plugin-babel"
import tailwindcss from "@tailwindcss/vite"
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react"
import { nitro } from "nitro/vite"
import { defineConfig } from "vite"

import { paraglideOptions } from "./paraglide.options.ts"

// Files in public/ keep their names from one deployment to the next, so a browser asks again after a day.
const STATIC_CACHE = {
  headers: { "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" }
}

const PUBLIC_FILES = [
  "/apple-touch-icon.png",
  "/favicon.ico",
  "/icon-192.png",
  "/icon-512.png",
  "/logo.png",
  "/logo.svg",
  "/logo.webp",
  "/og-en.png",
  "/og-tr.png"
]

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart(),
    // Builds the server for the host it runs on. Vercel is found by itself.
    nitro({ routeRules: Object.fromEntries(PUBLIC_FILES.map((path) => [path, STATIC_CACHE])) }),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
    paraglideVitePlugin(paraglideOptions)
  ]
})

export default config
