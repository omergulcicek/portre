import { siteConfig } from "@/config/site.config"

import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

const SCREENS = [1, 2, 3]

/** The app as the App Store shows it. Until it is there, only a developer sees this. */
export function AppStoreCard() {
  const { appStore } = siteConfig.links
  if (!appStore && !import.meta.env.DEV) return null

  return (
    <div className="flex flex-col gap-5 rounded-3xl border bg-muted/50 p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <img
          src="/app-store/icon.webp"
          alt=""
          width={64}
          height={64}
          className="size-16 rounded-[22.5%] border"
        />
        <div className="min-w-40 flex-1">
          <p className="font-semibold">{m.app_store_name()}</p>
          <p className="text-sm text-muted-foreground">{m.app_store_tagline()}</p>
        </div>
        <a
          href={appStore}
          className="inline-flex h-11 items-center rounded-2xl border-2 border-ink bg-turquoise px-4 font-semibold text-ink outline-none hover:bg-turquoise-strong focus-visible:ring-3 focus-visible:ring-ring max-sm:w-full max-sm:justify-center"
        >
          {m.app_store_download()}
        </a>
      </div>
      <div
        role="img"
        aria-label={m.app_store_screens()}
        className="grid grid-cols-3 gap-2 sm:gap-4"
      >
        {SCREENS.map((screen) => (
          <img
            key={screen}
            src={`/app-store/${getLocale()}-${screen}.webp`}
            alt=""
            width={480}
            height={1044}
            loading="lazy"
            className="h-auto w-full rounded-xl border sm:rounded-3xl"
          />
        ))}
      </div>
    </div>
  )
}
