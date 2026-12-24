/** The domain of an address, or nothing while the site only runs on a computer or an IP address. */
export function publicDomain(url: string) {
  const { hostname } = new URL(url)
  return /\.[a-z][a-z0-9-]*$/.test(hostname) ? hostname : undefined
}
