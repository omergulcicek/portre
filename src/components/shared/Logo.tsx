type LogoProps = { className?: string }

/** The drawing lives in the SVG file. Raise `v` when it changes. */
export function Logo({ className }: LogoProps) {
  return <img src="/logo.svg?v=9" alt="" width={40} height={40} className={className} />
}
