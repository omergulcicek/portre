import { Popover as BasePopover } from "@base-ui/react/popover"
import { cn } from "cn"

export function Popover(props: BasePopover.Root.Props) {
  return <BasePopover.Root {...props} />
}

export function PopoverTrigger(props: BasePopover.Trigger.Props) {
  return <BasePopover.Trigger data-slot="popover-trigger" {...props} />
}

export function PopoverContent({
  className,
  side = "top",
  sideOffset = 4,
  align = "center",
  collisionAvoidance,
  children,
  ...props
}: BasePopover.Popup.Props &
  Pick<BasePopover.Positioner.Props, "align" | "collisionAvoidance" | "side" | "sideOffset">) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner
        align={align}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
        collisionPadding={16}
        className="isolate z-50"
      >
        <BasePopover.Popup
          data-slot="popover-content"
          className={cn(
            "w-fit max-w-xs origin-(--transform-origin) rounded-xl bg-foreground px-4 py-2.5 text-sm text-background outline-none motion-reduce:animate-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className
          )}
          {...props}
        >
          {children}
          <BasePopover.Arrow className="data-[side=bottom]:bottom-full data-[side=bottom]:rotate-180 data-[side=left]:left-full data-[side=left]:-ml-1 data-[side=left]:-rotate-90 data-[side=right]:right-full data-[side=right]:-mr-1 data-[side=right]:rotate-90 data-[side=top]:top-full">
            <svg viewBox="0 0 16 8" className="block h-2 w-4 fill-foreground" aria-hidden>
              <path d="M0 0H16L9.4 7A2 2 0 0 1 6.6 7Z" />
            </svg>
          </BasePopover.Arrow>
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}

export function PopoverDescription(props: BasePopover.Description.Props) {
  return <BasePopover.Description data-slot="popover-description" {...props} />
}
