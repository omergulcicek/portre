/** The team and the bundle of the iOS app. */
const APP_ID = "78R4K7DFTQ.io.portre.app"

/** "a" and at least 19 more. The app has no ready-made portraits, so their names stay on the site. */
const PORTRAIT_ID = `a${"?".repeat(19)}*`

/** Links to a portrait open in the iOS app, when it is installed. */
export const appLinks = {
  applinks: {
    details: [
      {
        appIDs: [APP_ID],
        components: ["/", "/tr", "/tr/"].map((path) => ({ "/": path, "?": { p: PORTRAIT_ID } }))
      }
    ]
  }
}
