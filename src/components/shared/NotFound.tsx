import type { ReactNode } from "react"

import { Link } from "@tanstack/react-router"

import { getLangParam } from "@/helpers/localized-url"

import { Button } from "@/components/ui/button"
import * as m from "@/paraglide/messages.js"

type NotFoundProps = {
  /** Stands above the text. */
  children?: ReactNode
}

export function NotFound({ children }: NotFoundProps) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex flex-1 flex-col items-center justify-center gap-4 px-6 pt-8 pb-24 text-center outline-none"
    >
      {children}
      <p className="mt-4 text-sm font-medium text-muted-foreground tabular-nums">404</p>
      <h1 className="text-3xl font-bold tracking-tight text-balance">{m.not_found_title()}</h1>
      <p className="max-w-md text-balance text-muted-foreground">{m.not_found_description()}</p>
      <Button
        nativeButton={false}
        className="mt-2"
        render={<Link to="/{-$lang}" params={{ lang: getLangParam() }} />}
      >
        {m.go_home()}
      </Button>
    </main>
  )
}
