import { keepUps } from "@/features/portraits/constants/trick-ball.constants"
import { balloonRide } from "@/features/portraits/constants/trick-balloon.constants"
import { halay } from "@/features/portraits/constants/trick-halay.constants"
import { magic } from "@/features/portraits/constants/trick-magic.constants"
import { royalWave } from "@/features/portraits/constants/trick-royal.constants"
import type { CommonTrick, Trick } from "@/features/portraits/types/trick.types"

/** Loaded with the first trick. For a new one, add its name to CommonTrick, its file here, and that is all. */
export const TRICKS: Record<CommonTrick, Trick> = {
  balloon: balloonRide,
  ball: keepUps,
  magic,
  halay,
  royal: royalWave
}
