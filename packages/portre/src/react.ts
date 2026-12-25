import { createElement, useId, useMemo } from "react"

import type { PortreProps } from "@/features/portraits/types/portre.types"

import { TAG, writeAttributes } from "./attributes"
import { codeFor, randomAttribute } from "./random"
import { boxStyle, stillHtml } from "./still"

import "./element"

export function Portre(props: PortreProps) {
  const { title, size, popOut, fullBody } = props
  const id = codeFor(props.id, randomAttribute(props.random))
  const key = useId()
  const still = useMemo(
    () => ({
      __html: id === undefined ? "" : stillHtml({ id, title, size, popOut, fullBody }, key)
    }),
    [id, title, size, popOut, fullBody, key]
  )
  return createElement(TAG, {
    ...writeAttributes(props),
    style: boxStyle(size, fullBody),
    dangerouslySetInnerHTML: still,
    // The server already has the drawing of a name, and the browser is still loading it.
    suppressHydrationWarning: true
  })
}
