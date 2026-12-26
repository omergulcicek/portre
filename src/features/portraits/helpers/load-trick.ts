import type { SignatureTrick, Trick, TrickName } from "@/features/portraits/types/trick.types"

const common = () => import("@/features/portraits/constants/tricks.constants")
const rings = () => import("@/features/portraits/constants/trick-rings.constants")
const wands = () => import("@/features/portraits/constants/trick-wands.constants")
const heroes = () => import("@/features/portraits/constants/trick-heroes.constants")

const SIGNATURES: Record<SignatureTrick, () => Promise<Trick>> = {
  tongueOut: async () =>
    (await import("@/features/portraits/constants/trick-tongue.constants")).tongueOut,
  longLashes: async () =>
    (await import("@/features/portraits/constants/trick-lashes.constants")).longLashes,
  encore: async () =>
    (await import("@/features/portraits/constants/trick-encore.constants")).encore,
  aria: async () => (await import("@/features/portraits/constants/trick-aria.constants")).aria,
  lensGlow: async () =>
    (await import("@/features/portraits/constants/trick-lens-glow.constants")).lensGlow,
  smoothLean: async () =>
    (await import("@/features/portraits/constants/trick-smooth-lean.constants")).smoothLean,
  highVoltage: async () =>
    (await import("@/features/portraits/constants/trick-voltage.constants")).highVoltage,
  ringSign: async () =>
    (await import("@/features/portraits/constants/trick-ring-sign.constants")).ringSign,
  archery: async () => (await rings()).archery,
  warCry: async () => (await rings()).warCry,
  radiance: async () => (await rings()).radiance,
  cubism: async () =>
    (await import("@/features/portraits/constants/trick-cubism.constants")).cubism,
  brushwork: async () =>
    (await import("@/features/portraits/constants/trick-brushwork.constants")).brushwork,
  painting: async () =>
    (await import("@/features/portraits/constants/trick-painting.constants")).painting,
  roseScent: async () =>
    (await import("@/features/portraits/constants/trick-rose.constants")).roseScent,
  swordplay: async () =>
    (await import("@/features/portraits/constants/trick-swordplay.constants")).swordplay,
  whiteLight: async () => (await rings()).whiteLight,
  backfire: async () => (await wands()).backfire,
  feather: async () => (await wands()).feather,
  fireworks: async () => (await wands()).fireworks,
  snitch: async () => (await wands()).snitch,
  crossfire: async () => (await heroes()).crossfire,
  chaosMagic: async () => (await heroes()).chaosMagic,
  flight: async () => (await heroes()).flight,
  illusion: async () => (await heroes()).illusion,
  mandalas: async () => (await heroes()).mandalas,
  swagger: async () => (await heroes()).swagger,
  thunder: async () => (await heroes()).thunder
}

const isSignature = (name: TrickName): name is SignatureTrick => Object.hasOwn(SIGNATURES, name)

/** A ready-made portrait only loads the file with its own trick, and nobody else loads that one. */
export async function loadTrick(name: TrickName): Promise<Trick> {
  return isSignature(name) ? SIGNATURES[name]() : (await common()).TRICKS[name]
}
