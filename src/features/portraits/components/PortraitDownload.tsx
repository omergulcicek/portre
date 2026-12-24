import { useState } from "react"

import { DownloadIcon } from "lucide-react"
import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"

import { Button } from "@/components/ui/button"
import { PortraitOrGhost } from "@/features/portraits/components/PortraitOrGhost"
import { saveFile } from "@/features/portraits/helpers/save-file"
import { svgToPng } from "@/features/portraits/helpers/svg-to-png"
import type { Portrait as PortraitData } from "@/features/portraits/types/portrait.types"
import * as m from "@/paraglide/messages.js"

type PortraitDownloadProps = {
  /** `null` saves the ghost. */
  portrait: PortraitData | null
}

const SIZE = 1024

/** Drawn again away from the page: the one on the screen may be blinking or looking at the pointer. */
async function drawPng(portrait: PortraitData | null) {
  const box = document.createElement("div")
  const root = createRoot(box)
  try {
    flushSync(() => root.render(<PortraitOrGhost portrait={portrait} />))
    const svg = box.querySelector("svg")
    if (!svg) throw new Error("The portrait was not drawn")
    return await svgToPng(svg, SIZE)
  } finally {
    root.unmount()
  }
}

export function PortraitDownload({ portrait }: PortraitDownloadProps) {
  const [failed, setFailed] = useState(false)

  const download = async () => {
    setFailed(false)
    try {
      saveFile(await drawPng(portrait), "portre.png")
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
        className="h-11 rounded-2xl border-3 border-ink bg-white font-semibold text-ink shadow-none hover:bg-neutral-100 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background active:bg-neutral-100 max-md:scroll-mt-[calc(var(--mini)+2rem)] dark:border-input dark:bg-background dark:text-foreground dark:hover:bg-accent dark:active:bg-accent"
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
