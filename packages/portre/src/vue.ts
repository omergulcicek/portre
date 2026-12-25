import { computed, defineComponent, h, useId as nextId } from "vue"

import { DEFAULT_OPTIONS } from "@/features/portraits/constants/portre-options.constants"

import { TAG, writeAttributes } from "./attributes"
import { codeFor, randomAttribute } from "./random"
import { boxStyle, stillHtml } from "./still"

import "./element"

/** Vue reads a missing boolean as false, so the default has to be said here. */
const toggle = (value: boolean) => ({ type: Boolean, default: value })

export const Portre = defineComponent({
  name: "Portre",
  props: {
    id: String,
    // First a boolean, so that the name alone is one.
    random: { type: [Boolean, String, Number], default: undefined },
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
    const still = computed(() => {
      const id = codeFor(props.id, randomAttribute(props.random))
      return id === undefined ? "" : stillHtml({ ...props, id }, key)
    })
    return () =>
      h(TAG, {
        ...writeAttributes(props),
        style: boxStyle(props.size, props.fullBody),
        innerHTML: still.value
      })
  }
})
