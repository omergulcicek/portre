import { useId } from "react"

import { GITSCOUT_URLS } from "@/constants/gitscout.constants"

import { CalendarMark } from "@/components/shared/CalendarMark"
import { GitscoutMark } from "@/components/shared/GitscoutMark"
import { ViraStackMark } from "@/components/shared/ViraStackMark"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

/** The author's other projects. Takvim is only in Turkish, so the English page leaves it out. */
export function FooterProjects() {
  const titleId = useId()
  const turkish = getLocale() === "tr"

  const projects = [
    {
      name: "ViraStack",
      text: m.footer_project_virastack(),
      href: turkish ? "https://virastack.com/tr" : "https://virastack.com",
      Mark: ViraStackMark
    },
    {
      name: "Gitscout",
      text: m.footer_project_gitscout(),
      href: GITSCOUT_URLS[getLocale()],
      Mark: GitscoutMark
    },
    ...(turkish
      ? [
          {
            name: "Takvim",
            text: m.footer_project_takvim(),
            href: "https://takvim.omergulcicek.com",
            Mark: CalendarMark
          }
        ]
      : [])
  ]

  return (
    <div>
      <h2 id={titleId} className="text-xs">
        {m.footer_projects()}
      </h2>
      <ul
        aria-labelledby={titleId}
        className="-mx-2 mt-2 grid gap-1 md:auto-cols-fr md:grid-flow-col md:gap-4"
      >
        {projects.map(({ name, text, href, Mark }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-lg p-2 transition-colors outline-none hover:bg-foreground/5 focus-visible:ring-[3px] focus-visible:ring-ring"
            >
              <Mark aria-hidden className="size-7 shrink-0" />
              <span className="min-w-0">
                <span className="block font-semibold text-foreground">{name}</span>
                <span className="block text-pretty">{text}</span>
                <span className="sr-only"> {m.new_tab()}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
