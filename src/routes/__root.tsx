import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router"
import interLatin from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url"
import interCss from "@fontsource-variable/inter/index.css?url"

import { seoHeadMeta } from "@/config/seo.config"

import appCss from "@/styles/tailwind.css?url"

import { Providers } from "@/providers/Providers"

import { DefaultCatchBoundary } from "@/components/shared/DefaultCatchBoundary"
import { NotFound } from "@/components/shared/NotFound"
import { SiteFooter } from "@/components/shared/SiteFooter"
import { SiteHeader } from "@/components/shared/SiteHeader"
import { FooterFriend } from "@/features/portraits/components/FooterFriend"
import { getLocale } from "@/paraglide/runtime.js"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      ...seoHeadMeta()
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
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent
})

function RootComponent() {
  return (
    <Providers>
      <SiteHeader />
      <Outlet />
      <SiteFooter>
        <FooterFriend />
      </SiteFooter>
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
