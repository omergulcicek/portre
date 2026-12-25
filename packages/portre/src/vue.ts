import { computed, defineComponent, h, useId as nextId } from "vue"

import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"

import { TAG, writeAttributes } from "./attributes"
import { boxStyle, stillHtml } from "./still"

import "./element"

/** Vue reads a missing boolean as false, so the default has to be said here. */
const toggle = (value: boolean) => ({ type: Boolean, default: value })

export const Portre = defineComponent({
  name: "Portre",
  props: {
    id: { type: String, required: true },
    title: String,
    size: { type: Number, default: DEFAULT_OPTIONS.size },
    popOut: toggle(DEFAULT_OPTIONS.popOut),
    fullBody: toggle(DEFAULT_OPTIONS.fullBody),
    followPointer: toggle(DEFAULT_OPTIONS.followPointer),
    blink: toggle(DEFAULT_OPTIONS.blink),
    reactions: toggle(DEFAULT_OPTIONS.reactions),
    animated: toggle(DEFAULT_OPTIONS.animated)
  },
  setup(props) {
    const key = nextId()
    const still = computed(() => stillHtml(props, key))
    return () =>
      h(TAG, {
        ...writeAttributes(props),
        style: boxStyle(props.size, props.fullBody),
        innerHTML: still.value
      })
  }
})
