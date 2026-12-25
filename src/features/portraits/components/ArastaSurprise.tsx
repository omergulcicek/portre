import * as m from "@/paraglide/messages.js"

/** Arasta is not out yet, so it only says that something is coming. */
export function ArastaSurprise() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-[18px] border-2 border-dashed bg-muted/50 p-4 text-center">
      <span aria-hidden className="text-6xl font-bold text-muted-foreground/40">
        ?
      </span>
      <p className="text-sm font-medium text-muted-foreground">{m.places_surprise()}</p>
    </div>
  )
}
