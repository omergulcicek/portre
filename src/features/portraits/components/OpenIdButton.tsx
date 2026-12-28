import { useState } from "react"
import type { SubmitEvent } from "react"

import { useNavigate } from "@tanstack/react-router"

import { getLangParam } from "@/helpers/localized-url"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { readSharedId } from "@/features/portraits/helpers/read-shared-id"
import * as m from "@/paraglide/messages.js"

/** For an ID that somebody sent without its link. The back button returns to the page before. */
export function OpenIdButton() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)

  const show = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const id = readSharedId(String(new FormData(event.currentTarget).get("id")))
    setFailed(!id)
    if (!id) return
    setOpen(false)
    void navigate({ to: "/{-$lang}", params: { lang: getLangParam() }, search: { p: id } })
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        setFailed(false)
      }}
    >
      <PopoverTrigger render={<Button variant="outline" size="sm" className="mr-1 rounded-full" />}>
        {m.open_id_label()}
      </PopoverTrigger>
      <PopoverContent aria-label={m.open_id_label()} side="bottom" className="w-72 p-3">
        <form onSubmit={show} className="flex flex-col gap-2">
          <label htmlFor="open-id">{m.open_id_message()}</label>
          <div className="flex gap-2">
            {/* 16px, or an iPhone zooms the page in. */}
            <input
              id="open-id"
              name="id"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder={m.open_id_field()}
              aria-invalid={failed}
              aria-describedby="open-id-status"
              onChange={() => setFailed(false)}
              className="h-10 min-w-0 flex-1 rounded-lg bg-background px-3 text-base text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring"
            />
            <Button
              type="submit"
              className="h-10 rounded-lg bg-turquoise font-semibold text-ink hover:bg-turquoise-strong"
            >
              {m.open_id_show()}
            </Button>
          </div>
          <p id="open-id-status" role="status" className="text-xs empty:hidden">
            {failed && m.open_id_failed()}
          </p>
        </form>
      </PopoverContent>
    </Popover>
  )
}
