import { CheckIcon, LinkIcon, XIcon } from "lucide-react"

import { shareOnLinkedIn } from "@/helpers/linkedin-share-url"
import { localizedUrl } from "@/helpers/localized-url"
import { whatsappShareUrl, xIntentUrl } from "@/helpers/share-urls"

import { LinkedinMark } from "@/components/shared/LinkedinMark"
import { WhatsappMark } from "@/components/shared/WhatsappMark"
import { XMark } from "@/components/shared/XMark"
import { Button } from "@/components/ui/button"
import { useCopy } from "@/features/portraits/hooks/use-copy"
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

const BUTTON_CLASS =
  "h-14 w-9 rounded-2xl border bg-muted/50 px-0 sm:w-11 max-md:scroll-mt-[calc(var(--mini)+2rem)] md:w-auto md:flex-1"

/** One tap each. The link at the end of the text becomes the preview, with the portrait in it. */
export function PortraitShare({ id, readyMade, disabled, onShare }: PortraitShareProps) {
  const { status, copy } = useCopy(onShare)
  const link = () =>
    `${localizedUrl("/", getLocale())}?${new URLSearchParams({ p: id }).toString()}`
  const text = () => {
    const url = link()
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

  const copyLabel = {
    idle: m.share_copy_link(),
    copied: m.snippet_copied(),
    failed: m.share_copy_link_failed()
  }[status]
  const CopyMark = { idle: LinkIcon, copied: CheckIcon, failed: XIcon }[status]

  return (
    <div className="flex gap-1.5 sm:gap-2 md:flex-1">
      {targets.map(({ label, Mark, share }) => (
        <Button
          key={label}
          variant="ghost"
          disabled={disabled}
          aria-label={label}
          title={label}
          onClick={share}
          className={BUTTON_CLASS}
        >
          <Mark aria-hidden className="size-5" />
        </Button>
      ))}
      {/* For the places without a button here, such as Instagram or Discord. */}
      <Button
        variant="ghost"
        disabled={disabled}
        aria-label={copyLabel}
        title={copyLabel}
        onClick={() => void copy(link())}
        className={BUTTON_CLASS}
      >
        <CopyMark aria-hidden className="size-5" />
      </Button>
      <p role="status" className="sr-only">
        {status !== "idle" && copyLabel}
      </p>
    </div>
  )
}
