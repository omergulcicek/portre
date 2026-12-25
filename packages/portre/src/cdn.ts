import { cdnUrl } from "./cdn-url"

// The tag is in a folder of its own, where it finds the files beside it. A CDN also serves this one at
// the address of the package, and from there no name of another file would lead to it.
void import(/* @vite-ignore */ cdnUrl(import.meta.url))
