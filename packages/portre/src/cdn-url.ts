/** From package.json, see vite.config.ts. */
declare const PORTRE_VERSION: string

const FILE = "cdn/index.js"

/**
 * A CDN serves the script at the address of the package, like `/npm/portre@1`, or at its real one. The
 * exact version belongs to it: `@1` could already be a newer one there.
 */
export function cdnUrl(script: string) {
  const [url = ""] = script.split(/[?#]/)
  if (/\/portre(@[^/]*)?$/.test(url))
    return url.replace(/portre(@[^/]*)?$/, `portre@${PORTRE_VERSION}/dist/${FILE}`)
  return new URL(FILE, url).href
}
