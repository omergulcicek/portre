import { useId } from "react"

import {
  EXAMPLE_SIZES,
  NEED_ANIMATION,
  OPTION_ORDER
} from "@/features/portraits/constants/portre-options.constants"
import type { PortreOptions } from "@/features/portraits/types/portre.types"
import * as m from "@/paraglide/messages.js"

type SnippetOptionsProps = {
  options: PortreOptions
  onChange: (options: PortreOptions) => void
  /** The example has a code that nobody has. */
  nobody: boolean
  onNobodyChange: (nobody: boolean) => void
}

const LABELS: Record<keyof PortreOptions, () => string> = {
  popOut: m.option_pop_out,
  size: m.option_size,
  animated: m.option_animated,
  followPointer: m.option_follow_pointer,
  blink: m.option_blink,
  reactions: m.option_reactions
}

const rowClass = "relative flex h-9 items-center gap-2 text-sm md:h-10"
const nameClass = "font-mono text-xs text-muted-foreground max-[360px]:hidden"
const switchClass =
  "relative ml-auto h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full border-2 border-muted-foreground transition-colors outline-none before:absolute before:top-0.5 before:left-0.5 before:size-4 before:rounded-full before:bg-muted-foreground before:transition-transform checked:border-ink checked:bg-turquoise checked:before:translate-x-4 checked:before:bg-ink focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:before:transition-none"

/** Every option of the component, to turn on and off one by one, and what happens to a wrong code. */
export function SnippetOptions({ options, onChange, nobody, onNobodyChange }: SnippetOptionsProps) {
  const sizeId = useId()

  return (
    <div className="flex flex-col gap-3">
      <div className="divide-y">
        {OPTION_ORDER.map((name) => {
          if (name === "size") {
            return (
              <div key={name} role="radiogroup" aria-labelledby={sizeId} className={rowClass}>
                <span id={sizeId}>{LABELS.size()}</span>
                <span aria-hidden translate="no" className={nameClass}>
                  size
                </span>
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

          const disabled = !options.animated && NEED_ANIMATION.includes(name)
          return (
            <label
              key={name}
              className={`${rowClass} cursor-pointer has-disabled:cursor-not-allowed has-disabled:text-muted-foreground`}
            >
              {LABELS[name]()}
              <span aria-hidden translate="no" className={nameClass}>
                {name}
              </span>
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
      {/* On a ground of its own and without a name in code: it is not an option of the component. */}
      <label className={`${rowClass} cursor-pointer rounded-xl bg-muted/70 px-3`}>
        {m.snippet_nobody()}
        <input
          type="checkbox"
          role="switch"
          checked={nobody}
          onChange={(event) => onNobodyChange(event.target.checked)}
          className={switchClass}
        />
      </label>
    </div>
  )
}
