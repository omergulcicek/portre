import { INK, OFF_WHITE } from "@/features/portraits/constants/palette.constants"

/** White hair at both temples, for the short cut. Its outline is drawn again on top. */
export function PortraitGrayTemples() {
  return (
    <>
      <path
        d="M118 188C107 145 115 112 132 95C133 107 139 112 138 122C144 128 142 139 147 149C133 157 125 168 118 188ZM282 188C293 145 289 112 272 95C271 107 263 112 264 122C258 130 263 139 264 148C272 160 276 172 282 188Z"
        fill={OFF_WHITE}
      />
      <path
        d="M168 122C160 142 136 152 118 188C104 122 128 84 164 78M256 82C290 92 296 138 282 188C276 172 272 160 264 148"
        fill="none"
        stroke={INK}
        strokeWidth="7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </>
  )
}
