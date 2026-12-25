import { seededNumbers } from "@/features/portraits/helpers/seeded-numbers"

/** Around the face, in the units of the 400 grid. Behind the head there is nothing to see. */
const INSIDE = 84
/** The corners of the background of a full body. */
const OUTSIDE = 560
/** Each ring is this much larger than the one before, and so are its strokes. */
const GROWTH = 1.075
const PER_RING = 34

type NightOptions = {
  /** How many parts the night comes in, from the edge to the head. */
  parts: number
  colors: readonly string[]
  /** The warm dashes, which are shorter and fewer. */
  embers: readonly string[]
}

type NightPath = { color: string; width: number; d: string }

/** Brush strokes that turn around 0,0. Those of one color and size are one path, so it stays light. */
export function nightStrokes({ parts, colors, embers }: NightOptions): NightPath[][] {
  const random = seededNumbers(1887)
  const pick = (from: readonly string[]) => from[Math.floor(random() * from.length)] ?? ""
  const rings = Math.ceil(Math.log(OUTSIDE / INSIDE) / Math.log(GROWTH))
  // The part of the bust, which is all that most people see, gets as many parts as the rest.
  const partOf = (ring: number) =>
    Math.max(0, parts - 1 - Math.floor((ring / Math.min(rings, 17)) * parts))
  const night = Array.from({ length: parts }, () => new Map<string, NightPath>())

  for (let ring = 0; ring < rings; ring += 1) {
    const size = INSIDE * GROWTH ** ring
    const paths = night[partOf(ring)]
    for (let index = 0; index < PER_RING; index += 1) {
      const ember = random() < 0.14
      const color = pick(ember ? embers : colors)
      const angle = ((index + random() * 0.8) / PER_RING) * Math.PI * 2
      const radius = size * (1 + (random() - 0.5) * 0.06)
      const length = size * (ember ? 0.07 : 0.15 + random() * 0.09)
      const lean = angle + Math.PI / 2 + (random() - 0.5) * 0.22
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      const width = Math.round(size * (ember ? 0.036 : 0.05) * 2) / 2
      const key = `${color} ${width}`
      const path = paths?.get(key) ?? { color, width, d: "" }
      path.d += `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(lean) * length).toFixed(1)} ${(Math.sin(lean) * length).toFixed(1)}`
      paths?.set(key, path)
    }
  }
  return night.map((paths) => [...paths.values()])
}
