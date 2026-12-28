import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useRouterState
} from "@tanstack/react-router"
import interLatin from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url"
import interCss from "@fontsource-variable/inter/index.css?url"

import { seoHeadMeta } from "@/config/seo.config"
import { siteConfig } from "@/config/site.config"

import appCss from "@/styles/tailwind.css?url"

import { Providers } from "@/providers/Providers"

import { DefaultCatchBoundary } from "@/components/shared/DefaultCatchBoundary"
import { NotFound } from "@/components/shared/NotFound"
import { SiteFooter } from "@/components/shared/SiteFooter"
import { SiteHeader } from "@/components/shared/SiteHeader"
import { SkipLink } from "@/components/shared/SkipLink"
import { FooterFriend } from "@/features/portraits/components/FooterFriend"
import { LostGhost } from "@/features/portraits/components/LostGhost"
import { OpenIdButton } from "@/features/portraits/components/OpenIdButton"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

/** An address that no route has, or one whose page said that it does not exist. */
const isNotFound = (match: { status: string; _notFound?: boolean }) =>
  match.status === "notFound" || match._notFound === true

export const Route = createRootRoute({
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      ...seoHeadMeta(),
      ...(matches.some(isNotFound)
        ? [
            { title: `${m.not_found_title()} · ${siteConfig.shortName}` },
            { name: "robots", content: "noindex" }
          ]
        : [])
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // Preloading the Latin file keeps the swap from shifting the first paint.
      {
        rel: "preload",
        href: interLatin,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous"
      },
      { rel: "stylesheet", href: interCss },
      // Browsers cache icons for a long time: raise `v` here and in the manifest when the drawing changes.
      { rel: "icon", href: "/favicon.ico?v=10", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
      { rel: "icon", href: "/logo.webp?v=10", type: "image/webp", sizes: "96x96" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=10", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest?v=10" }
    ]
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => (
    <NotFound>
      <LostGhost />
    </NotFound>
  ),
  shellComponent: RootDocument,
  component: RootComponent
})

function RootComponent() {
  // One ghost is enough on a page that nobody has.
  const lost = useRouterState({ select: ({ matches }) => matches.some(isNotFound) })

  return (
    <Providers>
      <SkipLink />
      <SiteHeader>
        <OpenIdButton />
      </SiteHeader>
      <Outlet />
      <SiteFooter>{!lost && <FooterFriend />}</SiteFooter>
    </Providers>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  const lang = getLocale()
  return (
    <html lang={lang} className="h-full" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-full flex-col font-sans antialiased" suppressHydrationWarning>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
