import { INK } from "@/features/portraits/constants/palette.constants"

const EAR = "M-16 -58C-30 -84 -28 -108 -18 -108C-7 -108 -4 -84 -5 -62Z"
const INNER_EAR = "M-15 -66C-22 -84 -21 -98 -18 -98C-13 -98 -11 -84 -11 -68Z"

/** A rabbit down to its paws, which are at 0,0. The eye on the right can wink. */
export function TrickRabbit() {
  return (
    <g data-prop="rabbit" opacity="0" stroke={INK} strokeWidth="6" strokeLinejoin="round">
      {["", "scale(-1 1)"].map((side) => (
        <g key={side} transform={side}>
          <path d={EAR} fill="#fff" />
          <path d={INNER_EAR} fill="#f6b3c2" stroke="none" />
        </g>
      ))}
      <path
        d="M-32 -34C-32 -58 -18 -70 0 -70C18 -70 32 -58 32 -34C32 -14 24 2 0 2C-24 2 -32 -14 -32 -34Z"
        fill="#fff"
      />
      <g fill="#f6b3c2" stroke="none">
        <circle cx="-20" cy="-34" r="5" />
        <circle cx="20" cy="-34" r="5" />
      </g>
      <circle cx="-12" cy="-47" r="4.5" fill={INK} stroke="none" />
      <circle data-prop="rabbit-eye" r="4.5" fill={INK} stroke="none" />
      <path d="M-4 -38H4L0 -33Z" fill={INK} strokeWidth="2" />
      <path
        d="M0 -33V-29M-7 -28Q-3 -23 0 -29Q3 -23 7 -28"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M-4 -22H4V-15H-4Z" fill="#fff" strokeWidth="2.5" />
      <g fill="#fff" strokeWidth="5">
        <ellipse cx="-17" cy="-2" rx="9" ry="7" />
        <ellipse cx="17" cy="-2" rx="9" ry="7" />
      </g>
    </g>
  )
}
