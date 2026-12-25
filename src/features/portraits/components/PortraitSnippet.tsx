import { useId, useState } from "react"

import { siteConfig } from "@/config/site.config"

import { GithubStarLink } from "@/components/shared/GithubStarLink"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LanguageIcon } from "@/features/portraits/components/LanguageIcon"
import { Portre } from "@/features/portraits/components/Portre"
import { SnippetCode } from "@/features/portraits/components/SnippetCode"
import { SnippetOptions } from "@/features/portraits/components/SnippetOptions"
import type { Stranger } from "@/features/portraits/components/SnippetOptions"
import { BRAND_ID } from "@/features/portraits/constants/brand.constants"
import {
  DEFAULT_OPTIONS,
  INSTALL_COMMAND,
  SNIPPET_ID,
  SNIPPET_LANGUAGES
} from "@/features/portraits/constants/portre-options.constants"
import { decodePortrait, DEFAULT_PORTRAIT } from "@/features/portraits/helpers/portrait-code"
import { portraitId } from "@/features/portraits/helpers/portrait-id"
import type { PortreOptions, SnippetLanguage } from "@/features/portraits/types/portre.types"
import * as m from "@/paraglide/messages.js"

type PortraitSnippetProps = {
  code: string | undefined
  /** Goes up by one every time the code is copied, and the portrait cheers. */
  copies?: number
  /** Runs after the code is on the clipboard. */
  onCopy?: () => void
}

/** The portrait and its options on one side, the code for them on the other. */
export function PortraitSnippet({ code, copies = 0, onCopy }: PortraitSnippetProps) {
  const titleId = useId()
  const [options, setOptions] = useState<PortreOptions>(DEFAULT_OPTIONS)
  const [language, setLanguage] = useState<SnippetLanguage>("react")
  const [stranger, setStranger] = useState<Stranger>()

  // The code of a broken link is not worth copying, so the default one takes its place here.
  const id = {
    none: portraitId(decodePortrait(code) ?? DEFAULT_PORTRAIT),
    brand: BRAND_ID,
    nobody: m.snippet_nobody_code()
  }[stranger ?? "none"]

  return (
    <section aria-labelledby={titleId} className="mx-auto w-full max-w-5xl px-4 sm:px-6">
      {/* The columns of the studio above, so the code lines up with its tabs. The code is as tall as it
          is long, and next to the options it always stays shorter than they are. */}
      <div className="grid items-start gap-x-6 gap-y-4 border-t pt-8 pb-12 md:portrait-columns">
        <div className="flex flex-col gap-1 md:col-span-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 id={titleId} tabIndex={-1} className="font-semibold tracking-tight outline-none">
              {m.snippet_title()}
            </h2>
            {!siteConfig.npmPublished && (
              <span className="rounded-full border px-2 py-0.5 text-xs text-muted-foreground">
                {m.snippet_soon()}
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{m.snippet_description()}</p>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          {/* As tall as the largest example, so the options below it never move. */}
          <div className="flex h-60 items-center justify-center">
            <Portre id={id} title={m.snippet_example_label()} copies={copies} {...options} />
          </div>
          <SnippetOptions
            options={options}
            onChange={setOptions}
            stranger={stranger}
            onStrangerChange={setStranger}
          />
        </div>
        {/* Level with an example of the usual size, which is in the middle of its stage. */}
        <div
          id={SNIPPET_ID}
          // Next to the example the title fits above it. On a phone the options would push the code out of the window.
          className="flex min-w-0 scroll-mt-4 flex-col gap-6 self-stretch max-md:mt-2 md:mt-10 md:scroll-mt-40"
        >
          <Tabs
            className="min-w-0"
            value={language}
            onValueChange={(value: SnippetLanguage) => setLanguage(value)}
          >
            <TabsList aria-labelledby={titleId} className="h-10 w-full rounded-xl p-0">
              {SNIPPET_LANGUAGES.map(({ id: value, label }) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  translate="no"
                  className="group h-full rounded-xl border-2 border-transparent font-semibold transition-colors hover:text-foreground focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background data-active:border-ink data-active:bg-turquoise data-active:text-ink data-active:shadow-none data-active:hover:text-ink"
                >
                  <LanguageIcon language={value} />
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            {SNIPPET_LANGUAGES.map(({ id: value }) => (
              // The code itself takes the focus.
              <TabsContent
                key={value}
                value={value}
                tabIndex={-1}
                className="flex flex-col gap-2 text-xs leading-normal inert:hidden md:leading-relaxed"
              >
                {value !== "html" && (
                  <p
                    translate="no"
                    className="rounded-xl border bg-muted/50 p-3 font-mono select-all"
                  >
                    {INSTALL_COMMAND}
                  </p>
                )}
                <SnippetCode
                  id={id}
                  options={options}
                  language={value}
                  labelledBy={titleId}
                  onCopy={onCopy}
                />
                {value === "html" && (
                  <p className="px-3 pt-1 text-sm text-muted-foreground">{m.snippet_html_note()}</p>
                )}
              </TabsContent>
            ))}
          </Tabs>
          {/* Level with the last options, however short the code is. */}
          {siteConfig.repoPublic && (
            <div className="mt-auto flex justify-center md:pb-1.5">
              <GithubStarLink />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
