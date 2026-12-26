import { useState } from "react"

import { DownloadIcon } from "lucide-react"
import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"

import { trackEvent } from "@/lib/analytics"

import { Button } from "@/components/ui/button"
import { PortraitOrGhost } from "@/features/portraits/components/PortraitOrGhost"
import { portreWidth } from "@/features/portraits/helpers/portre-width"
import { saveImage } from "@/features/portraits/helpers/save-image"
import { squareCorners } from "@/features/portraits/helpers/square-corners"
import { svgToPng } from "@/features/portraits/helpers/svg-to-png"
import { getWardrobe } from "@/features/portraits/helpers/wardrobe"
import type { Portrait as PortraitData } from "@/features/portraits/types/portrait.types"
import * as m from "@/paraglide/messages.js"

type PortraitDownloadProps = {
  /** `null` saves the ghost. */
  portrait: PortraitData | null
  /** Saves the ghost of the brand then. */
  brand?: boolean
  fullBody: boolean
}

const SIZE = 1024
/** Higher than the bust, so the face is not much smaller. */
const FULL_BODY_SIZE = 1600

/** Says who it is and where it comes from, when somebody finds it later or gets it from a friend. */
function fileName(portrait: PortraitData | null) {
  const name = portrait?.character && getWardrobe()?.names[portrait.character]
  return name ? `${name} - portre.io.png` : "portre.png"
}

/** Drawn again away from the page: the one on the screen may be blinking or looking at the pointer. */
async function drawPng(who: Pick<PortraitDownloadProps, "portrait" | "brand">, fullBody: boolean) {
  const box = document.createElement("div")
  const root = createRoot(box)
  try {
    flushSync(() => root.render(<PortraitOrGhost {...who} fullBody={fullBody} />))
    const svg = box.querySelector("svg")
    if (!svg) throw new Error("The portrait was not drawn")
    squareCorners(svg)
    const height = fullBody ? FULL_BODY_SIZE : SIZE
    return await svgToPng(svg, { width: portreWidth(height, fullBody), height })
  } finally {
    root.unmount()
  }
}

export function PortraitDownload({ portrait, brand, fullBody }: PortraitDownloadProps) {
  const [failed, setFailed] = useState(false)

  const download = async () => {
    setFailed(false)
    try {
      await saveImage(await drawPng({ portrait, brand }, fullBody), fileName(portrait))
      trackEvent("portrait_download")
    } catch (error) {
      reportError(error)
      setFailed(true)
    }
  }

  return (
    <>
      <Button
        size="lg"
        onClick={() => void download()}
        className="h-11 rounded-2xl border-2 border-ink bg-white font-semibold text-ink shadow-none hover:bg-neutral-100 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background active:bg-neutral-100 max-md:scroll-mt-[calc(var(--mini)+2rem)] dark:border-input dark:bg-background dark:text-foreground dark:hover:bg-accent dark:active:bg-accent"
      >
        <DownloadIcon aria-hidden />
        {m.studio_download()}
      </Button>
      {/* In the gap below the buttons, so it moves nothing when it shows up. */}
      <p
        role="status"
        className="absolute inset-x-0 top-full pt-1 text-center text-xs text-destructive"
      >
        {failed && m.studio_download_failed()}
      </p>
    </>
  )
}
