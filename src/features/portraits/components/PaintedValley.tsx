import { FULL_BODY_FRAMES } from "@/features/portraits/constants/frames.constants"
import { feetLine } from "@/features/portraits/helpers/body-size"
import type { Portrait } from "@/features/portraits/types/portrait.types"

type PaintedValleyProps = {
  /** Its `data-prop`. */
  name: string
  height: Portrait["height"]
}

const CLIP = "valley-edge"

/**
 * The valley of the painting: mountains in the haze, a lake, a winding road and a bridge. It fills the
 * background of the clothes down to their hem, and has no outlines, so that it stays far away.
 */
export function PaintedValley({ name, height }: PaintedValleyProps) {
  const ground = FULL_BODY_FRAMES[height].waist
  // From the size it was drawn in.
  const place = `translate(${ground.x - 200} ${ground.y - feetLine(height)}) scale(${ground.width / 420})`

  return (
    <g data-prop={name} opacity="0">
      <g transform={place}>
        <clipPath id={CLIP}>
          <rect width="420" height="311" rx="77" />
        </clipPath>
        <g clipPath={`url(#${CLIP})`} strokeLinecap="round">
          <path d="M0 0H420V311H0Z" fill="#dfe2b4" />
          <path d="M0 0H420V46Q300 66 210 50Q90 34 0 56Z" fill="#c9d6ac" />
          <path
            d="M0 104L22 72L38 86L58 46L74 70L88 58L112 98L134 84L160 118H262L286 82L300 92L322 50L340 78L356 62L380 96L398 80L420 100V180H0Z"
            fill="#9dbfb4"
          />
          <path
            d="M0 140L20 112L44 128L66 92L84 118L104 108L132 142H290L312 112L330 124L352 90L374 120L394 108L420 134V200H0Z"
            fill="#6f9f97"
          />
          <path
            d="M66 92L84 118L76 124L68 112L56 122L50 120ZM352 90L374 120L364 124L354 110L342 118L338 108Z"
            fill="#a9cdbf"
          />
          <path d="M0 158Q110 146 210 156T420 150V214H0Z" fill="#a8d3cf" />
          <path
            d="M14 172H74M96 182H140M300 170H372M330 184H402"
            stroke="#d6ece2"
            strokeWidth="4"
          />
          <path d="M0 190Q44 170 92 188T186 200V311H0Z" fill="#8f9a55" />
          <path d="M420 184Q372 168 326 186T236 202V311H420Z" fill="#7f8d4d" />
          <path
            d="M0 226Q60 206 128 226T210 232V311H0ZM420 222Q356 206 300 226T210 236V311H420Z"
            fill="#a5803f"
          />
          <path
            d="M-10 268C44 262 96 256 86 238C78 224 30 228 34 212C38 200 74 202 78 192"
            fill="none"
            stroke="#d9a65a"
            strokeWidth="13"
          />
          <path
            d="M430 262C392 262 344 254 352 238C358 226 388 226 384 214"
            fill="none"
            stroke="#b9dcd4"
            strokeWidth="14"
          />
          <path d="M322 236Q352 206 392 228L394 238Q352 220 326 246Z" fill="#c98f4c" />
          <path d="M0 274H420V311H0Z" fill="#5f4630" />
          <path d="M0 274H420" stroke="#83613f" strokeWidth="6" />
        </g>
      </g>
    </g>
  )
}
