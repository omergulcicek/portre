function loadImage(source: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error("The browser could not read the drawing"))
    image.src = source
  })
}

/** Draws an SVG on a transparent PNG. Only what is in the SVG itself counts, not the CSS of the page. */
export async function svgToPng(
  svg: SVGSVGElement,
  { width, height }: { width: number; height: number }
) {
  const copy = svg.cloneNode(true) as SVGSVGElement
  // Without a size of its own, some browsers draw an SVG image small and then stretch it, or not at all.
  copy.setAttribute("width", String(width))
  copy.setAttribute("height", String(height))
  const markup = new XMLSerializer().serializeToString(copy)

  // A data URL, because Safari has refused to read a canvas back after a blob URL.
  const image = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`)
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext("2d")
  if (!context) throw new Error("The browser has no 2D canvas")
  context.drawImage(image, 0, 0, width, height)

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error("The browser could not make a PNG"))
    }, "image/png")
  })
}
