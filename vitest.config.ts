import { paraglideVitePlugin } from "@inlang/paraglide-js"
import viteReact from "@vitejs/plugin-react"
import { defineConfig } from "vitest/config"

import { paraglideOptions } from "./paraglide.options"

export default defineConfig({
  plugins: [viteReact(), paraglideVitePlugin(paraglideOptions)],
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    css: false,
    // The studio draws dozens of portraits, and looking up roles among them is slow on a busy machine.
    testTimeout: 15_000
  }
})
