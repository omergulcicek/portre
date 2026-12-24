import { useId, useState } from "react"

import { siteConfig } from "@/config/site.config"

import { Portre } from "@/features/portraits/components/Portre"
import { SnippetCode } from "@/features/portraits/components/SnippetCode"
import { SnippetOptions } from "@/features/portraits/components/SnippetOptions"
import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"
import {
  decodePortrait,
  DEFAULT_PORTRAIT,
  encodePortrait
} from "@/features/portraits/helpers/portrait-code"
import type { PortreOptions } from "@/features/portraits/types/portre.types"
import * as m from "@/paraglide/messages.js"

type PortraitSnippetProps = {
  code: string | undefined
  /** Goes up by one every time the code is copied, and the portrait cheers. */
  copies?: number
  /** Runs after the code is on the clipboard. */
  onCopy?: () => void
}

/** The code on one side and what it does on the other. */
export function PortraitSnippet({ code, copies = 0, onCopy }: PortraitSnippetProps) {
  const titleId = useId()
  const [options, setOptions] = useState<PortreOptions>(DEFAULT_OPTIONS)
  const [nobody, setNobody] = useState(false)

  // The code of a broken link is not worth copying, so the default one takes its place here.
  const id = nobody
    ? m.snippet_nobody_code()
    : encodePortrait(decodePortrait(code) ?? DEFAULT_PORTRAIT)

  return (
    <section aria-labelledby={titleId} className="mx-auto w-full max-w-5xl px-4 sm:px-6">
      {/* The columns of the studio above, so the code lines up with the tabs. */}
      <div className="grid gap-6 border-t pt-8 pb-12 md:portrait-columns">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h2 id={titleId} className="font-semibold tracking-tight">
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
          {/* As large as the largest example, so nothing moves around it. Next to the code it is in
              the middle of the column: the padding is as tall as the title and the gap above. */}
          <div className="flex min-h-60 items-center justify-center md:flex-1 md:pb-17">
            <Portre id={id} title={m.snippet_example_label()} copies={copies} {...options} />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <SnippetCode id={id} options={options} labelledBy={titleId} onCopy={onCopy} />
          <SnippetOptions
            options={options}
            onChange={setOptions}
            nobody={nobody}
            onNobodyChange={setNobody}
          />
        </div>
      </div>
    </section>
  )
}
