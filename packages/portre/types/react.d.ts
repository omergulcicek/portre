import type { DetailedHTMLProps, HTMLAttributes, ReactElement } from "react"

import type { PortreAvatarAttributes, PortreProps } from "./props.js"

import "./index.js"

export type { PortreProps }

export declare function Portre(props: PortreProps): ReactElement

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "portre-avatar": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> &
        PortreAvatarAttributes
    }
  }
}
