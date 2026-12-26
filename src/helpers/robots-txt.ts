/**
 * The image of a shared portrait is drawn on the server, and there are as many as there are codes. No
 * search leads to one, so crawlers stay away from them. The pages are open to everybody, AI included.
 */
const DISALLOW = ["/og/", "/_serverFn/"]

/** They read this file too, and without the images a shared link has no picture. */
const PREVIEW_BOTS = [
  "Twitterbot",
  "facebookexternalhit",
  "Facebot",
  "LinkedInBot",
  "Slackbot",
  "Slackbot-LinkExpanding",
  "Discordbot",
  "TelegramBot",
  "WhatsApp"
]

export function robotsTxt(siteUrl: string) {
  return [
    ...PREVIEW_BOTS.map((bot) => `User-agent: ${bot}`),
    "Allow: /",
    "",
    "User-agent: *",
    ...DISALLOW.map((path) => `Disallow: ${path}`),
    "",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    ""
  ].join("\n")
}
