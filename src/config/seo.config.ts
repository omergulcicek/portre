import { siteConfig } from "@/config/site.config"

import { localizedUrl } from "@/helpers/localized-url"

import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"
import type { Locale } from "@/paraglide/runtime.js"

const OG_LOCALES: Record<Locale, string> = { en: "en_US", tr: "tr_TR" }

/** Shared SEO fields used by the root route `head()` and social meta tags. */
const defaultSeo = {
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name
  },
  twitter: {
    card: "summary_large_image"
  }
} as const

/** The 1200 x 630 image of a shared link. A deeper route can replace the one of the root route. */
export function shareImageMeta(path: string, alt: string) {
  const image = `${siteConfig.url}${path}`

  return [
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: alt },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: alt }
  ]
}

/** Flatten `defaultSeo` into TanStack Router `head().meta` entries. */
export function seoHeadMeta() {
  const og = defaultSeo.openGraph
  const twitter = defaultSeo.twitter
  const title = m.site_title()
  const description = m.site_description()
  const locale = getLocale()

  return [
    { title },
    { name: "description", content: description },
    { name: "author", content: defaultSeo.creator },
    { name: "creator", content: defaultSeo.creator },
    { name: "robots", content: "index, follow" },
    // Proves to Google Search Console whose site this is. It has to stay.
    {
      name: "google-site-verification",
      content: "AJ6m1YFvIhTJjMwRXglzBzCuWFA1NezCpksTDg2P04Y"
    },
    { property: "og:type", content: og.type },
    { property: "og:locale", content: OG_LOCALES[locale] },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:site_name", content: og.siteName },
    { name: "twitter:card", content: twitter.card },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    ...shareImageMeta(`/og-${locale}.png`, m.site_image_alt()),
    // Tells search engines what the page is: a free tool that runs in the browser.
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: siteConfig.name,
        url: localizedUrl("/", locale),
        description,
        image: `${siteConfig.url}/og-${locale}.png`,
        inLanguage: locale,
        applicationCategory: "DesignApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
      }
    }
  ]
}
