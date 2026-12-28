export type SiteConfig = {
  name: string
  shortName: string
  description: string
  url: string
  links: {
    github: string
    buyMeACoffee: string
    /** Set it when the app is in the App Store. */
    appStore?: string
  }
  /** Off, nothing links to the repo, because GitHub shows visitors a missing page. */
  repoPublic: boolean
  /** The "Use it on your site" section on the home page. */
  showSnippet: boolean
  /** Off, that section says the package is still to come. */
  npmPublished: boolean
}
