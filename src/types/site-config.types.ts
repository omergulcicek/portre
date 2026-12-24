export type SiteConfig = {
  name: string
  shortName: string
  description: string
  url: string
  links: {
    github: string
  }
  /** The "Use it in React" section on the home page. */
  showReactSnippet: boolean
  /** Off, that section says the package is still to come. */
  npmPublished: boolean
}
