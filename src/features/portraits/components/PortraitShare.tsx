import { shareOnLinkedIn } from "@/helpers/linkedin-share-url"
import { localizedUrl } from "@/helpers/localized-url"
import { whatsappShareUrl, xIntentUrl } from "@/helpers/share-urls"

import { LinkedinMark } from "@/components/shared/LinkedinMark"
import { WhatsappMark } from "@/components/shared/WhatsappMark"
import { XMark } from "@/components/shared/XMark"
import { Button } from "@/components/ui/button"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

type PortraitShareProps = {
  id: string
  /** The ID is the name of a ready-made portrait, so the text does not call it the visitor's own. */
  readyMade: boolean
  /** The ghost has no portrait to show. */
  disabled: boolean
  onShare?: () => void
}

/** One tap each. The link at the end of the text becomes the preview, with the portrait in it. */
export function PortraitShare({ id, readyMade, disabled, onShare }: PortraitShareProps) {
  const text = () => {
    const url = `${localizedUrl("/", getLocale())}?${new URLSearchParams({ p: id }).toString()}`
    return readyMade ? m.share_text_ready({ url }) : m.share_text({ id, url })
  }
  const open = (url: string) => {
    onShare?.()
    window.open(url, "_blank", "noopener,noreferrer")
  }
  const targets = [
    {
      label: m.share_on_whatsapp(),
      Mark: WhatsappMark,
      share: () => open(whatsappShareUrl(text()))
    },
    { label: m.share_on_x(), Mark: XMark, share: () => open(xIntentUrl(text())) },
    {
      label: m.share_on_linkedin(),
      Mark: LinkedinMark,
      share: () =>
        void shareOnLinkedIn(text()).then((result) => {
          if (result === "opened") onShare?.()
        })
    }
  ]

  return (
    <div className="flex gap-2 md:flex-1">
      {targets.map(({ label, Mark, share }) => (
        <Button
          key={label}
          variant="ghost"
          disabled={disabled}
          aria-label={label}
          title={label}
          onClick={share}
          className="h-14 w-11 rounded-2xl border bg-muted/50 px-0 max-md:scroll-mt-[calc(var(--mini)+2rem)] md:w-auto md:flex-1"
        >
          <Mark aria-hidden className="size-5" />
        </Button>
      ))}
    </div>
  )
}
