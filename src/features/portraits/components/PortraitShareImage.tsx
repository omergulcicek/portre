import { Portrait } from "@/features/portraits/components/Portrait"
import { INK } from "@/features/portraits/constants/palette.constants"
import { SHARE_IMAGE } from "@/features/portraits/constants/share-image.constants"
import type { Portrait as PortraitData } from "@/features/portraits/types/portrait.types"

type PortraitShareImageProps = {
  portrait: PortraitData
  /** The address in the corner, such as `example.com`. Its font only has `a-z`, `0-9`, `.` and `-`. */
  domain?: string
}

/** "Portre" as an outline, so the server needs no bold font: Inter 700, 44 px, letter spacing -0.03em. */
const WORDMARK =
  "M66.9 102L66.9 70L79.4 70Q83 70 85.6 71.4Q88.1 72.8 89.5 75.2Q90.8 77.6 90.8 80.8Q90.8 84 89.5 86.4Q88.1 88.8 85.5 90.2Q82.9 91.5 79.2 91.5L71.2 91.5L71.2 86.3L78.2 86.3Q80.2 86.3 81.5 85.6Q82.8 84.9 83.4 83.6Q84.1 82.4 84.1 80.8Q84.1 79.2 83.4 78Q82.8 76.7 81.5 76.1Q80.2 75.4 78.2 75.4L73.5 75.4L73.5 102L66.9 102ZM104.3 102.5Q100.7 102.5 98.1 100.9Q95.4 99.4 94 96.6Q92.6 93.8 92.6 90.1Q92.6 86.4 94 83.6Q95.4 80.8 98.1 79.2Q100.7 77.7 104.3 77.7Q107.9 77.7 110.6 79.2Q113.2 80.8 114.6 83.6Q116.1 86.4 116.1 90.1Q116.1 93.8 114.6 96.6Q113.2 99.4 110.6 100.9Q107.9 102.5 104.3 102.5ZM104.3 97.4Q106 97.4 107.2 96.5Q108.4 95.5 108.9 93.8Q109.5 92.2 109.5 90.1Q109.5 88 108.9 86.3Q108.4 84.6 107.2 83.7Q106 82.8 104.3 82.8Q102.6 82.8 101.4 83.7Q100.3 84.6 99.7 86.3Q99.1 88 99.1 90.1Q99.1 92.2 99.7 93.8Q100.3 95.5 101.4 96.5Q102.6 97.4 104.3 97.4ZM119.2 102L119.2 78L125.5 78L125.5 82.2L125.7 82.2Q126.4 79.9 128 78.8Q129.5 77.7 131.5 77.7Q132 77.7 132.6 77.7Q133.2 77.8 133.6 77.9L133.6 83.6Q133.2 83.5 132.4 83.4Q131.5 83.3 130.8 83.3Q129.4 83.3 128.2 83.9Q127 84.6 126.3 85.7Q125.7 86.8 125.7 88.3L125.7 102L119.2 102ZM148.6 78L148.6 82.9L134.4 82.9L134.4 78L148.6 78ZM137.7 72.3L144.1 72.3L144.1 95Q144.1 96.1 144.6 96.7Q145.1 97.2 146.3 97.2Q146.7 97.2 147.4 97.1Q148 97 148.4 96.9L149.3 101.8Q148.2 102.1 147.1 102.2Q146.1 102.3 145.1 102.3Q141.5 102.3 139.6 100.6Q137.7 98.8 137.7 95.5L137.7 72.3ZM151.5 102L151.5 78L157.7 78L157.7 82.2L158 82.2Q158.6 79.9 160.2 78.8Q161.8 77.7 163.8 77.7Q164.3 77.7 164.8 77.7Q165.4 77.8 165.9 77.9L165.9 83.6Q165.4 83.5 164.6 83.4Q163.8 83.3 163.1 83.3Q161.6 83.3 160.4 83.9Q159.2 84.6 158.6 85.7Q157.9 86.8 157.9 88.3L157.9 102L151.5 102ZM177.9 102.5Q174.2 102.5 171.5 101Q168.9 99.5 167.4 96.7Q166 93.9 166 90.1Q166 86.4 167.4 83.6Q168.8 80.8 171.4 79.3Q174 77.7 177.5 77.7Q179.9 77.7 181.9 78.4Q184 79.2 185.5 80.7Q187.1 82.2 187.9 84.5Q188.8 86.8 188.8 89.9L188.8 91.7L168.6 91.7L168.6 87.6L185.7 87.6L182.7 88.7Q182.7 86.8 182.1 85.5Q181.5 84.1 180.4 83.3Q179.3 82.5 177.6 82.5Q175.9 82.5 174.8 83.3Q173.6 84.1 173 85.4Q172.4 86.7 172.4 88.4L172.4 91.3Q172.4 93.4 173.1 94.8Q173.8 96.2 175 96.9Q176.3 97.6 178 97.6Q179.1 97.6 180 97.3Q181 97 181.6 96.3Q182.3 95.7 182.6 94.8L188.5 95.9Q187.9 97.9 186.4 99.4Q185 100.8 182.8 101.7Q180.7 102.5 177.9 102.5Z"

/** What a shared link shows: the visitor's own portrait. It becomes a PNG, so CSS does not reach it. */
export function PortraitShareImage({ portrait, domain }: PortraitShareImageProps) {
  const { width, height } = SHARE_IMAGE

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
    >
      <rect width={width} height={height} fill="#fff" />
      <path d={WORDMARK} fill={INK} />
      {domain && (
        <text x="64" y="566.5" fontFamily="Inter" fontSize="26" fill="#6b6471">
          {domain}
        </text>
      )}
      <svg x="584" y="14" width="560" height="560" overflow="visible">
        <Portrait portrait={portrait} frame="popOut" hem />
      </svg>
    </svg>
  )
}
