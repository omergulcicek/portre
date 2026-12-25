import type { SVGProps } from "react"

type MorphProps = Omit<SVGProps<SVGPathElement>, "d" | "from" | "to"> & {
  bust: string
  body: string
  fullBody: boolean
}

/** A path that has one shape in a bust and another in a full body. draw-frame.ts draws the way between. */
export function Morph({ bust, body, fullBody, ...props }: MorphProps) {
  return (
    <path
      className="portrait-morph"
      data-bust={bust}
      data-body={body}
      d={fullBody ? body : bust}
      {...props}
    />
  )
}
