import { createFileRoute } from "@tanstack/react-router"

import { siteConfig } from "@/config/site.config"

import { hreflangLinks, localizedUrl } from "@/helpers/localized-url"

import { AppStoreCard } from "@/components/shared/AppStoreCard"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

const EMAIL = "iletisim@omergulcicek.com"

/** The App Store links here too, for the privacy policy and for support. */
export const Route = createFileRoute("/{-$lang}/privacy")({
  head: () => {
    const title = `${m.privacy_title()} · ${siteConfig.shortName}`
    const description = m.privacy_description()
    const url = localizedUrl("/privacy", getLocale())
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url }
      ],
      links: [{ rel: "canonical", href: url }, ...hreflangLinks("/privacy")]
    }
  },
  component: Privacy
})

function Privacy() {
  const sections = [
    {
      title: m.privacy_app_title(),
      items: [
        m.privacy_app_data(),
        m.privacy_app_portrait(),
        m.privacy_app_photos(),
        m.privacy_app_payment()
      ]
    },
    {
      title: m.privacy_site_title(),
      items: [m.privacy_site_link(), m.privacy_site_analytics(), m.privacy_site_host()]
    }
  ]

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 pt-8 pb-32 outline-none sm:px-6"
    >
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight">{m.privacy_title()}</h1>
        <p>{m.privacy_intro()}</p>
      </header>
      <AppStoreCard />
      {sections.map(({ title, items }) => (
        <section key={title} className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">{title}</h2>
          <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-muted-foreground">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
      <section id="contact" className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">{m.privacy_contact_title()}</h2>
        <p>
          {m.privacy_contact()}{" "}
          <a href={`mailto:${EMAIL}`} className="font-medium underline underline-offset-4">
            {EMAIL}
          </a>
        </p>
      </section>
      <p className="text-sm text-muted-foreground">{m.privacy_updated()}</p>
    </main>
  )
}
