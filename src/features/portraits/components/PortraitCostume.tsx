import { GalaChest } from "@/features/portraits/components/GalaChest"
import { GownChest } from "@/features/portraits/components/GownChest"
import { KaftanBust } from "@/features/portraits/components/KaftanBust"
import { StageChest } from "@/features/portraits/components/StageChest"
import { SIDES } from "@/features/portraits/constants/drawing.constants"
import {
  CLOTHES_COLORS,
  DWARVEN,
  INK,
  RANGER,
  ROBE,
  STEEL
} from "@/features/portraits/constants/palette.constants"
import { chainMail } from "@/features/portraits/helpers/chain-mail"
import type { Portrait } from "@/features/portraits/types/portrait.types"

export type PortraitCostumeProps = {
  clothes: Portrait["clothes"]
  fill: string
  detail: string
  skin: string
}

/** Where the cloak lies in folds around the neck. */
const SIDE_FOLDS = "M156 314C149 320 140 324 130 325M244 314C251 320 260 324 270 325"

/** The clothes that only ready-made portraits wear, over the chest of a bust. */
export function PortraitCostume(props: PortraitCostumeProps) {
  const { clothes, fill, detail, skin } = props
  const line = {
    stroke: INK,
    strokeWidth: 7,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const
  }

  return (
    <>
      {clothes === "tactical" && (
        <>
          {SIDES.map((side) => (
            <g key={side} transform={side} fill="none" {...line} stroke={detail} strokeWidth="4">
              <path d="M112 338C132 352 142 380 142 420M142 372L176 352" />
            </g>
          ))}
          <path
            d="M158 296C166 314 184 328 200 336C216 328 234 314 242 296L250 326C238 348 216 356 200 358C184 356 162 348 150 326Z"
            fill={fill}
            {...line}
          />
          <path d="M200 338V420" {...line} strokeWidth="13" />
          <path d="M200 340V420" stroke={STEEL.shade} strokeWidth="6" strokeDasharray="4 3" />
          <rect
            x="195"
            y="352"
            width="10"
            height="17"
            rx="4"
            fill={STEEL.shade}
            {...line}
            strokeWidth="3"
          />
        </>
      )}
      {clothes === "spySuit" && (
        <>
          {SIDES.map((side) => (
            <path
              key={side}
              transform={side}
              d="M112 338C132 352 142 380 142 420"
              fill="none"
              {...line}
              stroke={detail}
              strokeWidth="4"
            />
          ))}
          {/* No collar, and the zip is open: its teeth run along both edges down to the slider. */}
          <path
            d="M168 314C176 338 224 338 232 314V318C232 344 216 376 200 402C184 376 168 344 168 318Z"
            fill={skin}
          />
          {SIDES.map((side) => (
            <g key={side} transform={side} fill="none">
              <path d="M167 318C167 344 183 376 200 402" {...line} strokeWidth="10" />
              <path
                d="M166.5 322C167 346 183 376 199 400"
                stroke={STEEL.shade}
                strokeWidth="4"
                strokeDasharray="4 3"
                strokeLinecap="butt"
              />
            </g>
          ))}
          <path d="M200 402V420" {...line} strokeWidth="11" />
          <path d="M194 398H206V410H194Z" fill={STEEL.shade} {...line} strokeWidth="4" />
        </>
      )}
      {clothes === "sorceress" && (
        <>
          <path
            d="M160 314C158 344 138 366 106 384V420H294V384C262 366 242 344 240 314Z"
            fill={fill}
            {...line}
          />
          <path
            d="M200 372V420M162 372C170 386 172 402 172 420M238 372C230 386 228 402 228 420"
            fill="none"
            {...line}
            strokeWidth="5"
          />
          <path d="M186 344H214L200 368Z" fill={skin} {...line} strokeWidth="5" />
          <path
            d="M166 292Q200 316 234 292L242 326Q200 352 158 326Z"
            fill={CLOTHES_COLORS.black}
            {...line}
          />
          <path
            d="M180 318L184 330M200 322V335M220 318L216 330"
            {...line}
            stroke={fill}
            strokeWidth="5"
          />
        </>
      )}
      {clothes === "ranger" && (
        <>
          <path
            d="M200 345V420M191 370L209 380M209 370L191 380M191 392L209 402M209 392L191 402"
            fill="none"
            {...line}
            stroke={RANGER.lace}
            strokeWidth="4"
          />
          {SIDES.map((side) => (
            <g key={side} transform={side} {...line}>
              <path d="M164 316C98 330 62 356 62 420H168L158 330Z" fill={RANGER.coat} />
              <path
                d="M108 362C100 380 98 400 98 420M118 366C110 382 108 402 108 420"
                fill="none"
                stroke={RANGER.seam}
                strokeWidth="3.5"
                strokeDasharray="5 8"
              />
            </g>
          ))}
          <path d="M282 326L172 408" {...line} strokeWidth="24" />
          <path d="M282 326L172 408" {...line} stroke={RANGER.leather} strokeWidth="12" />
          <path
            d="M241 351L251 364M249 345L259 358"
            {...line}
            stroke={STEEL.shade}
            strokeWidth="4"
          />
          {SIDES.map((side) => (
            <path
              key={side}
              transform={side}
              d="M166 296C142 304 114 312 100 326C128 340 164 346 200 341V331C182 327 171 314 166 296Z"
              fill={fill}
              {...line}
            />
          ))}
          <path d={SIDE_FOLDS} fill="none" {...line} strokeOpacity="0.35" strokeWidth="5" />
          <path
            d="M200 318C211 324 213 337 200 351C187 337 189 324 200 318Z"
            fill={STEEL.shade}
            {...line}
            strokeWidth="5"
          />
          <path d="M200 328V342" {...line} stroke={RANGER.coat} strokeWidth="3" />
        </>
      )}
      {clothes === "chainmail" && (
        <>
          <path
            d={chainMail({ left: 146, top: 347, columns: 9, rows: 7, size: 6 })}
            fill="none"
            stroke={DWARVEN.link}
            strokeWidth="3"
          />
          {SIDES.map((side) => (
            <g key={side} transform={side} {...line}>
              <path d="M164 316C98 330 62 356 62 420H184L148 324Z" fill={DWARVEN.leather} />
              <path d="M146 336L174 412" fill="none" stroke={fill} strokeWidth="5" />
              <path
                d="M112 352C98 372 92 396 92 420M128 346L152 420"
                fill="none"
                stroke={DWARVEN.seam}
                strokeWidth="4"
                strokeDasharray="6 9"
              />
            </g>
          ))}
          <path d="M168 380H232" {...line} strokeWidth="22" />
          <path d="M168 380H232" {...line} stroke={DWARVEN.seam} strokeWidth="10" />
          <rect
            x="189"
            y="369"
            width="22"
            height="22"
            rx="4"
            fill={fill}
            {...line}
            strokeWidth="5"
          />
        </>
      )}
      {clothes === "mantle" && (
        <>
          <path d="M200 350V420" fill="none" {...line} stroke={ROBE.shade} strokeWidth="4" />
          {SIDES.map((side) => (
            <g key={side} transform={side} {...line}>
              <path
                d="M166 300C98 324 62 356 62 420H160C166 384 180 356 200 338C182 332 170 320 166 300Z"
                fill={fill}
              />
              <path
                d="M166 350C152 366 143 390 139 420"
                fill="none"
                strokeOpacity="0.3"
                strokeWidth="5"
              />
            </g>
          ))}
          <path
            d="M200 330L212 344L200 360L188 344Z"
            fill={STEEL.shade}
            {...line}
            strokeWidth="5"
          />
        </>
      )}
      {clothes === "kaftan" && <KaftanBust />}
      {clothes === "gown" && <GownChest skin={skin} />}
      {clothes === "stage" && <StageChest />}
      {clothes === "gala" && <GalaChest skin={skin} />}
      {clothes === "armor" && (
        <>
          <path
            d="M200 340V420M172 344C180 358 190 364 200 366C210 364 220 358 228 344"
            fill="none"
            {...line}
            strokeWidth="5"
          />
          {SIDES.map((side) => (
            <g key={side} transform={side} {...line}>
              <path d="M164 316C98 330 62 356 62 420H116C116 388 128 350 160 326Z" fill={fill} />
              {["translate(143 344)", "translate(168 370)"].map((place, index) => (
                <g key={place} transform={place} fill={STEEL.shade} strokeWidth="5">
                  <circle r={index === 0 ? 13 : 11} />
                  <circle r="4" fill={STEEL.base} stroke="none" />
                </g>
              ))}
            </g>
          ))}
        </>
      )}
      {clothes === "cape" &&
        SIDES.map((side) => (
          <g key={side} transform={side} fill={fill} {...line}>
            <path d="M164 316C98 330 62 356 62 420H146C144 390 152 362 172 344Z" />
            {/* Stands up behind the jaw. The face covers the rest of it. */}
            <path d="M176 352C174 330 170 312 166 290L107 250C98 280 102 310 116 334C134 346 154 352 176 352Z" />
            <path
              d="M118 274C116 296 124 314 136 326"
              fill="none"
              stroke={INK}
              strokeOpacity="0.35"
              strokeWidth="5"
            />
            <circle cx="166" cy="346" r="7" fill="#f5bd42" strokeWidth="4" />
          </g>
        ))}
    </>
  )
}
