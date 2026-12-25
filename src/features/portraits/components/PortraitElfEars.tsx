export type PortraitElfEarsProps = {
  base: string
  shade: string
}

/** On top of the hair, which would hide the tips. */
export function PortraitElfEars({ base, shade }: PortraitElfEarsProps) {
  return ["", "translate(400 0) scale(-1 1)"].map((side) => (
    <g key={side} transform={side || undefined}>
      <path d="M125 184Q106 166 82 154Q84 192 106 214Q118 222 126 214" fill={base} />
      <path d="M117 204Q103 192 97 175" fill="none" stroke={shade} strokeWidth="5" />
    </g>
  ))
}
