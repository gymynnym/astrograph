'use client'

import { cn } from 'cn'
import { Popover as PopoverPrimitive } from 'radix-ui'
import * as React from 'react'

function Popover({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverContent({
  className,
  align = 'center',
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-hidden data-[state=closed]:pointer-events-none',
          className,
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
}

function PopoverAnchor({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

const surfacePadding = 8
const arrowWidth = 14
const arrowHeight = 6

function surfacePath(
  width: number,
  height: number,
  radius: number,
  side?: string,
  arrowCenter?: number,
) {
  const x = surfacePadding + 0.5
  const y = surfacePadding + 0.5
  const right = x + width - 1
  const bottom = y + height - 1
  const halfArrow = arrowWidth / 2
  const r = Math.min(radius, width / 2, height / 2)
  const horizontal = side === 'top' || side === 'bottom'
  const lower = (horizontal ? x : y) + r + halfArrow
  const upper = (horizontal ? right : bottom) - r - halfArrow
  const center =
    arrowCenter === undefined || upper < lower
      ? undefined
      : Math.min(upper, Math.max(lower, arrowCenter + surfacePadding))

  const topArrow =
    side === 'bottom' && center !== undefined
      ? `L ${center - halfArrow} ${y} L ${center} ${y - arrowHeight} L ${center + halfArrow} ${y}`
      : ''
  const rightArrow =
    side === 'left' && center !== undefined
      ? `L ${right} ${center - halfArrow} L ${right + arrowHeight} ${center} L ${right} ${center + halfArrow}`
      : ''
  const bottomArrow =
    side === 'top' && center !== undefined
      ? `L ${center + halfArrow} ${bottom} L ${center} ${bottom + arrowHeight} L ${center - halfArrow} ${bottom}`
      : ''
  const leftArrow =
    side === 'right' && center !== undefined
      ? `L ${x} ${center + halfArrow} L ${x - arrowHeight} ${center} L ${x} ${center - halfArrow}`
      : ''

  return [
    `M ${x + r} ${y}`,
    topArrow,
    `L ${right - r} ${y} Q ${right} ${y} ${right} ${y + r}`,
    rightArrow,
    `L ${right} ${bottom - r} Q ${right} ${bottom} ${right - r} ${bottom}`,
    bottomArrow,
    `L ${x + r} ${bottom} Q ${x} ${bottom} ${x} ${bottom - r}`,
    leftArrow,
    `L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z`,
  ].join(' ')
}

function PopoverSurface() {
  const anchor = React.useRef<HTMLSpanElement>(null)
  const fill = React.useRef<HTMLDivElement>(null)
  const outline = React.useRef<SVGPathElement>(null)

  React.useLayoutEffect(() => {
    const marker = anchor.current
    const arrow = marker?.parentElement
    const content = marker?.closest<HTMLElement>('[data-slot="popover-content"]')
    const surface = fill.current
    const border = outline.current
    if (!arrow || !content || !surface || !border) return

    function redraw() {
      if (!arrow || !content || !surface || !border) return
      const style = getComputedStyle(content)
      const width = Number.parseFloat(style.width)
      const height = Number.parseFloat(style.height)
      if (!(width > 0 && height > 0)) return
      const side = content.dataset.side
      const contentBox = content.getBoundingClientRect()
      const arrowBox = arrow.getBoundingClientRect()
      const horizontal = side === 'top' || side === 'bottom'
      const arrowPosition = horizontal
        ? ((arrowBox.left + arrowBox.width / 2 - contentBox.left) * width) / contentBox.width
        : ((arrowBox.top + arrowBox.height / 2 - contentBox.top) * height) / contentBox.height
      const center =
        arrow.style.visibility !== 'hidden' && Number.isFinite(arrowPosition)
          ? arrowPosition
          : undefined

      const shape = surfacePath(
        width,
        height,
        Number.parseFloat(style.borderTopLeftRadius),
        side,
        center,
      )
      surface.style.clipPath = `path("${shape}")`
      border.setAttribute('d', shape)
    }

    const size = new ResizeObserver(redraw)
    const placement = new MutationObserver(redraw)
    size.observe(content)
    placement.observe(content, { attributes: true, attributeFilter: ['data-side'] })
    placement.observe(arrow, { attributes: true, attributeFilter: ['style'] })
    redraw()
    return () => {
      size.disconnect()
      placement.disconnect()
    }
  }, [])

  return (
    <>
      <PopoverPrimitive.Arrow asChild width={arrowWidth} height={arrowHeight}>
        <span
          ref={anchor}
          aria-hidden="true"
          className="pointer-events-none h-1.5 w-3.5 opacity-0"
        />
      </PopoverPrimitive.Arrow>
      <div
        ref={fill}
        aria-hidden="true"
        data-slot="popover-surface"
        className="pointer-events-none absolute -inset-2 -z-10 bg-popover/50 backdrop-blur-xs"
      />
      <svg
        aria-hidden="true"
        data-slot="popover-outline"
        className="pointer-events-none absolute -inset-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)]"
      >
        <path ref={outline} fill="none" className="stroke-border" />
      </svg>
    </>
  )
}

function PopoverHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="popover-header"
      className={cn('flex flex-col gap-1 text-sm', className)}
      {...props}
    />
  )
}

function PopoverTitle({ className, ...props }: React.ComponentProps<'h2'>) {
  return <div data-slot="popover-title" className={cn('font-medium', className)} {...props} />
}

function PopoverDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="popover-description"
      className={cn('text-muted-foreground', className)}
      {...props}
    />
  )
}

export {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverSurface,
  PopoverTitle,
  PopoverTrigger,
}
