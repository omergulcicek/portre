import { useId, useState } from "react"

import { DicesIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Portre } from "@/features/portraits/components/Portre"
import { encodePortrait, randomPortrait } from "@/features/portraits/helpers/portrait-code"
import { seededId } from "@/features/portraits/helpers/seeded-id"
import * as m from "@/paraglide/messages.js"

/** The same for the server and the browser. From then on every click brings somebody else. */
const FIRST = seededId("portre")

const SEEDS = ["1", "2", "3"]

/** What `random` does in the package: one that always changes, and some that never do. */
export function PortraitRandom() {
  const titleId = useId()
  const [anybody, setAnybody] = useState(FIRST)

  return (
    <section aria-labelledby={titleId} className="mx-auto w-full max-w-5xl px-4 sm:px-6">
      <div className="border-t pt-8 pb-12">
        <h2 id={titleId} className="font-semibold tracking-tight">
          {m.random_title()}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{m.random_description()}</p>
        <div className="mt-6 flex flex-wrap gap-x-12 gap-y-7">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-3">
              <Portre id={anybody} size={80} />
              <Button
                variant="outline"
                size="icon"
                aria-label={m.random_again()}
                onClick={() => setAnybody(encodePortrait(randomPortrait()))}
                className="size-11 rounded-full"
              >
                <DicesIcon aria-hidden />
              </Button>
            </div>
            <code translate="no" className="font-mono text-xs text-muted-foreground">
              {"<Portre random />"}
            </code>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-7">
            {SEEDS.map((seed) => (
              <li key={seed} className="flex flex-col gap-2.5">
                <Portre id={seededId(seed)} size={80} />
                <code translate="no" className="font-mono text-xs text-muted-foreground">
                  {`random="${seed}"`}
                </code>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
