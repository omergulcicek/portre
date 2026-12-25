import { FULL_BODY_FRAME } from "@/features/portraits/constants/frames.constants"

/** How wide a portrait of this size is: a square, or the narrower drawing of a full body. */
export const portreWidth = (size: number, fullBody: boolean) =>
  fullBody ? (size * FULL_BODY_FRAME.viewWidth) / FULL_BODY_FRAME.viewHeight : size
