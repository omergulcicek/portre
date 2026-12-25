import { PersonStandingIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import * as m from "@/paraglide/messages.js"

type FullBodyToggleProps = {
  pressed: boolean
  onClick: () => void
  /** Only the icon, for a place without room for words. */
  small?: boolean
  className?: string
}

export function FullBodyToggle({ pressed, onClick, small, className }: FullBodyToggleProps) {
  return (
    <Button
      variant="outline"
      size={small ? "icon" : "sm"}
      aria-pressed={pressed}
      aria-label={small ? m.option_full_body() : undefined}
      title={small ? m.option_full_body() : undefined}
      onClick={onClick}
      className={cn(
        "rounded-full aria-pressed:border-ink aria-pressed:bg-turquoise aria-pressed:text-ink aria-pressed:hover:bg-turquoise-strong dark:aria-pressed:border-ink dark:aria-pressed:bg-turquoise",
        className
      )}
    >
      <PersonStandingIcon aria-hidden />
      {!small && m.option_full_body()}
    </Button>
  )
}
