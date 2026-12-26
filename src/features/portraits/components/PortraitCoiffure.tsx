import { INK, STAGE } from "@/features/portraits/constants/palette.constants"

/** Blond hair, blown dry: high above the forehead, and swept back over the ears. */
export function PortraitCoiffure() {
  return (
    <g stroke={INK} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M128 216C116 222 104 212 103 198C92 176 92 152 106 136C104 98 142 60 200 58C258 56 298 90 296 132C310 150 308 178 297 198C296 212 284 222 272 216C276 200 276 184 270 170C264 154 254 144 240 138C214 142 182 140 162 128C156 146 134 156 130 178C127 192 126 204 128 216Z"
        fill={STAGE.hair}
      />
      <path
        d="M158 116C151 102 160 86 180 75M188 122C182 108 192 90 214 76M216 124C216 110 226 98 248 88M243 126C248 114 260 108 277 110M262 138C269 132 278 131 288 137M140 130C132 118 136 102 148 92M114 194C107 180 109 164 119 152M286 194C293 182 293 168 288 158"
        fill="none"
        stroke={STAGE.lock}
        strokeWidth="5"
      />
    </g>
  )
}
