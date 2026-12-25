import { saveFile } from "@/features/portraits/helpers/save-file"

/** Computers have a share sheet too, but a plain download is what people expect there. */
function canShare(file: File) {
  return (
    matchMedia("(pointer: coarse)").matches &&
    typeof navigator.canShare === "function" &&
    navigator.canShare({ files: [file] })
  )
}

const isNamed = (error: unknown, ...names: string[]) =>
  error instanceof DOMException && names.includes(error.name)

/**
 * A download on an iPhone ends up in Files. The share sheet can put the image in Photos, so phones and
 * tablets get that. Only the file is shared: with a text next to it, the sheet may not offer to save.
 */
export async function saveImage(image: Blob, name: string) {
  const file = new File([image], name, { type: image.type })
  if (!canShare(file)) {
    saveFile(image, name)
    return
  }
  try {
    await navigator.share({ files: [file] })
  } catch (error) {
    // Closed by the person, or still open after a second tap. Anything else must not lose the image.
    if (!isNamed(error, "AbortError", "InvalidStateError")) saveFile(image, name)
  }
}
