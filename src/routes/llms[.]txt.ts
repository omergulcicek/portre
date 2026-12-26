import { createFileRoute } from "@tanstack/react-router"

import { siteConfig } from "@/config/site.config"

import { THEMES } from "@/features/portraits/constants/themes.constants"
import { LOOK_EXAMPLE, lookList } from "@/features/portraits/helpers/portrait-look"

const usage = `## Use a portrait on a site

The npm package is \`portre\`. The id is the \`p\` in the address of a portrait.

\`\`\`jsx
import { Portre } from "portre/react"

<Portre id="einstein" size={80} />
\`\`\`

Vue has the same component in \`portre/vue\`. Without a framework:

\`\`\`html
<script type="module" src="https://cdn.jsdelivr.net/npm/portre@1"></script>
<portre-avatar code="einstein" size="80"></portre-avatar>
\`\`\`

`

/** What the site is, and how an AI makes a portrait for somebody. Written from the options, so it is never old. */
const body = () => `# ${siteConfig.name}

> A free avatar maker. The portraits blink, look around and follow the pointer. No account, no uploads and no API: a portrait lives in its link.

- English: ${siteConfig.url}/
- Turkish: ${siteConfig.url}/tr

## Make a portrait for somebody

Write a link with the choices in words:

${siteConfig.url}/?look=${LOOK_EXAMPLE}

For a page in Turkish, start with ${siteConfig.url}/tr?look= instead. Use only the names below, exactly as they are written. Hair and beard go from short to long. Parts that you leave out keep their default. From a photo, pick the closest option for each part that it shows. The site can not receive the photo, so give the person the link to open.

${lookList()}

## Ready-made portraits

They open with ${siteConfig.url}/?p=<id>:

${THEMES.flatMap(({ people }) => people.map(({ id }) => id)).join(", ")}

${siteConfig.npmPublished ? usage : ""}## Source

${siteConfig.links.github}
`

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () =>
        new Response(body(), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
    }
  }
})
