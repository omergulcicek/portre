import { useSyncExternalStore } from "react"

import { MoonIcon, SunIcon } from "lucide-react"

import { useTheme } from "@/providers/ThemeProvider"

import { Button } from "@/components/ui/button"
import * as m from "@/paraglide/messages.js"

const neverChanges = () => () => {}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  // The server does not know the theme, so the icon waits for the browser.
  const isClient = useSyncExternalStore(
    neverChanges,
    () => true,
    () => false
  )

  if (!isClient) {
    return <Button variant="ghost" size="icon" aria-hidden className="size-8 opacity-0" />
  }

  const isDark = resolvedTheme === "dark"

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-8 text-muted-foreground"
      aria-label={isDark ? m.theme_to_light() : m.theme_to_dark()}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
    </Button>
  )
}
