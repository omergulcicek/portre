import { paraglideVitePlugin } from "@inlang/paraglide-js"
import viteReact from "@vitejs/plugin-react"
import { defineConfig } from "vitest/config"

import { paraglideOptions } from "./paraglide.options.ts"

export default defineConfig({
  test: {
    projects: [
      {
        plugins: [viteReact(), paraglideVitePlugin(paraglideOptions)],
        resolve: { tsconfigPaths: true },
        test: {
          name: "site",
          environment: "jsdom",
          setupFiles: ["./src/test/setup.ts"],
          include: ["src/**/*.test.{ts,tsx}"],
          css: false,
          // The studio draws dozens of portraits, and looking up roles among them is slow on a busy machine.
          testTimeout: 15_000
        }
      },
      {
        // The npm package runs the portraits on Preact.
        extends: "./packages/portre/vite.config.ts",
        test: {
          name: "package",
          environment: "jsdom",
          setupFiles: ["./packages/portre/vitest.setup.ts"],
          include: ["packages/**/*.test.ts"]
        }
      }
    ]
  }
})
