/** @type {import('knip').KnipConfig} */
const config = {
  entry: [
    "src/router.tsx",
    "src/start.ts",
    "src/server.ts",
    "src/routes/**/*.{ts,tsx}",
    "packages/portre/src/{element.tsx,react.ts,vue.ts,svg.ts,cn.ts,wardrobe-packed.ts,cdn.ts}",
    "packages/portre/types/{index,react,vue,svg}.d.ts"
  ],
  project: ["src/**/*.{ts,tsx,js,jsx}", "packages/**/*.{ts,tsx}", "!packages/*/dist/**"],
  ignore: [
    // components.json points shadcn at this file.
    "src/lib/utils.ts"
  ],
  ignoreDependencies: [
    // Imported from tailwind.css; knip does not follow CSS imports.
    "tailwindcss",
    "tw-animate-css",
    "shadcn",
    // Left from the starter and used nowhere. Take them out of package.json and of this list.
    "@hookform/resolvers",
    "@tanstack/react-query",
    "@tanstack/react-router-ssr-query",
    "msw",
    "react-hook-form",
    "sonner",
    "usehooks-ts",
    "zustand"
  ],
  rules: {
    dependencies: "error",
    exports: "warn",
    types: "warn",
    files: "warn"
  }
}

module.exports = config
