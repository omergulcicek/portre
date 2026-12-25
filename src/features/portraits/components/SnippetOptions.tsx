import { useId } from "react"

import {
  EXAMPLE_SIZES,
  OPTION_ORDER
} from "@/features/portraits/constants/portre-options.constants"
import { hasNoEffect } from "@/features/portraits/helpers/has-no-effect"
import type { PortreOptions } from "@/features/portraits/types/portre.types"
import * as m from "@/paraglide/messages.js"

/** Who the example shows instead of the portrait: Portre itself, or the ghost of a wrong code. */
export type Stranger = "brand" | "nobody"

type SnippetOptionsProps = {
  options: PortreOptions
  onChange: (options: PortreOptions) => void
  stranger: Stranger | undefined
  onStrangerChange: (stranger: Stranger | undefined) => void
}

const LABELS: Record<keyof PortreOptions, () => string> = {
  popOut: m.option_pop_out,
  fullBody: m.option_full_body,
  size: m.option_size,
  animated: m.option_animated,
  followPointer: m.option_follow_pointer,
  blink: m.option_blink,
  reactions: m.option_reactions
}

const STRANGERS = [
  { name: "brand", label: m.snippet_brand },
  { name: "nobody", label: m.snippet_nobody }
] as const satisfies readonly { name: Stranger; label: () => string }[]

const rowClass = "relative flex h-9 items-center gap-2 text-sm"
const switchClass =
  "relative ml-auto h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full border-2 border-muted-foreground transition-colors outline-none before:absolute before:top-0.5 before:left-0.5 before:size-4 before:rounded-full before:bg-muted-foreground before:transition-transform checked:border-ink checked:bg-turquoise checked:before:translate-x-4 checked:before:bg-ink focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:before:transition-none"

/** Every option of the component, to turn on and off one by one, and who else a code can show. */
export function SnippetOptions({
  options,
  onChange,
  stranger,
  onStrangerChange
}: SnippetOptionsProps) {
  const sizeId = useId()

  return (
    <div className="@container flex flex-col gap-2">
      <div className="grid gap-x-8 *:border-b @md:grid-cols-2">
        {OPTION_ORDER.map((name) => {
          if (name === "size") {
            return (
              <div key={name} role="radiogroup" aria-labelledby={sizeId} className={rowClass}>
                <span id={sizeId}>{LABELS.size()}</span>
                <span className="ml-auto flex">
                  {EXAMPLE_SIZES.map((size) => (
                    <label key={size} className="relative cursor-pointer">
                      <input
                        type="radio"
                        name={sizeId}
                        checked={options.size === size}
                        onChange={() => onChange({ ...options, size })}
                        className="peer absolute inset-0 size-full cursor-pointer opacity-0"
                      />
                      <span className="block rounded-xl border-2 border-transparent px-2 py-1 text-xs font-semibold text-muted-foreground tabular-nums transition-colors peer-checked:border-ink peer-checked:bg-turquoise peer-checked:text-ink peer-hover:text-foreground peer-checked:peer-hover:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-foreground">
                        {size}
                      </span>
                    </label>
                  ))}
                </span>
              </div>
            )
          }

          const disabled = hasNoEffect(name, options)
          return (
            <label
              key={name}
              className={`${rowClass} cursor-pointer has-disabled:cursor-not-allowed has-disabled:text-muted-foreground`}
            >
              {LABELS[name]()}
              <input
                type="checkbox"
                role="switch"
                checked={options[name] && !disabled}
                disabled={disabled}
                onChange={(event) => onChange({ ...options, [name]: event.target.checked })}
                className={switchClass}
              />
            </label>
          )
        })}
      </div>
      {/* On a ground of their own below the others: they are not options of the component. */}
      <div className="grid gap-2 @md:grid-cols-2">
        {STRANGERS.map(({ name, label }) => (
          <label key={name} className={`${rowClass} cursor-pointer rounded-xl bg-muted/70 px-3`}>
            {label()}
            <input
              type="checkbox"
              role="switch"
              checked={stranger === name}
              onChange={(event) => onStrangerChange(event.target.checked ? name : undefined)}
              className={switchClass}
            />
          </label>
        ))}
      </div>
    </div>
  )
}
