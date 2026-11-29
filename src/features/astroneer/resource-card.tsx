import { Handle, type NodeProps, Position, useReactFlow } from '@xyflow/react'
import { cn } from 'cn'
import { Globe } from 'lucide-react'
import { createContext, useCallback, useContext, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverSurface,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { strings } from './localization'
import type { ResourceNode } from './plan-graph'
import { ResourceIcon } from './resource-icon'
import { ModelViewport, ResourcePreviewImage } from './resource-model-viewport'
import { bundledModelPreview, bundledModelUrl, resourceAppearance } from './resource-models'

const doubleClickDelayMs = 250
const resourcePopoverClassName =
  'relative isolate max-w-[calc(100vw-1rem)] border-0 bg-transparent p-0'

export const ResourceDetails = createContext<{
  openId?: string
  setOpen: (id: string, open: boolean) => void
} | null>(null)

export function ResourceCard({
  id,
  data,
  selected,
  sourcePosition = Position.Right,
  targetPosition = Position.Left,
}: NodeProps<ResourceNode>) {
  const trigger = useRef<HTMLButtonElement>(null)
  const details = useRef<HTMLDivElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const { getViewport, setViewport } = useReactFlow()
  const detailControl = useContext(ResourceDetails)
  const detailsOpen = detailControl?.openId === id
  const setDetailsOpen = detailControl?.setOpen
  const closedFromOutside = useRef(false)
  const changeDetailsOpen = useCallback(
    (open: boolean) => setDetailsOpen?.(id, open),
    [id, setDetailsOpen],
  )
  const sideBySide = sourcePosition === Position.Bottom

  useEffect(() => {
    if (!detailsOpen) return

    function closeOutside(event: PointerEvent) {
      if (event.pointerType === 'touch' && !event.isPrimary) return
      const target = event.target
      if (
        target instanceof Element &&
        !trigger.current?.contains(target) &&
        !details.current?.contains(target) &&
        !preview.current?.contains(target)
      ) {
        closedFromOutside.current = true
        changeDetailsOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeOutside, true)
    return () => document.removeEventListener('pointerdown', closeOutside, true)
  }, [changeDetailsOpen, detailsOpen])

  useEffect(() => {
    if (!detailsOpen) return

    let moving = false
    const timer = window.setTimeout(() => {
      const anchor = trigger.current?.getBoundingClientRect()
      const infoSide = details.current?.dataset.side
      const previewSide = preview.current?.dataset.side
      if (!anchor || !infoSide || !previewSide) return
      if (
        infoSide === (sideBySide ? 'right' : 'bottom') &&
        previewSide === (sideBySide ? 'left' : 'top')
      ) {
        return
      }

      const viewport = getViewport()
      const target = sideBySide
        ? { ...viewport, x: viewport.x + (window.innerWidth - anchor.width) / 2 - anchor.left }
        : { ...viewport, y: viewport.y + (window.innerHeight - anchor.height) / 2 - anchor.top }
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      moving = !reducedMotion
      void setViewport(target, { duration: reducedMotion ? 0 : 420, interpolate: 'linear' }).then(
        () => {
          moving = false
        },
      )
    }, doubleClickDelayMs)
    return () => {
      window.clearTimeout(timer)
      if (moving) void setViewport(getViewport())
    }
  }, [detailsOpen, getViewport, setViewport, sideBySide])

  const handleClassName = 'size-0 min-h-0 min-w-0 border-0 opacity-0'
  const input = data.hasInputs && (
    <Handle type="target" position={targetPosition} className={handleClassName} />
  )
  const output = data.hasOutputs && (
    <Handle type="source" position={sourcePosition} className={handleClassName} />
  )

  if (data.kind === 'station') {
    return (
      <div className="grid size-full place-items-center">
        <Card
          className={cn(
            'relative w-fit max-w-full rounded-full border-0 py-1 shadow-none backdrop-blur-xs',
            selected ? 'bg-primary/15 dark:bg-primary/25' : 'bg-foreground/8 dark:bg-muted/60',
          )}
        >
          {input}
          <CardContent className="flex items-center justify-center gap-1.5 px-2 text-center">
            <ResourceIcon id={data.displayItemId} size="xs" />
            <div
              className="line-clamp-2 min-w-0 text-[10px] leading-tight font-medium wrap-anywhere"
              title={data.name}
            >
              {data.name}
            </div>
          </CardContent>
          {output}
        </Card>
      </div>
    )
  }

  const model = bundledModelUrl(data.itemId)
  const appearance = model ? undefined : resourceAppearance(data.itemId)
  const hasPreview = Boolean(model || appearance)
  const t = strings(data.locale)

  return (
    <Card
      className={cn(
        'h-full py-0',
        selected
          ? 'border-primary/45 bg-primary/15 backdrop-blur-xs dark:bg-primary/25'
          : data.requiredIngredient &&
              'border-yellow-500/55 bg-yellow-300/35 dark:border-yellow-400/40 dark:bg-yellow-400/20',
      )}
    >
      {input}
      <Popover open={detailsOpen} onOpenChange={changeDetailsOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={trigger}
            type="button"
            variant="ghost"
            aria-label={data.name}
            className={cn(
              'h-full w-full flex-col justify-start gap-1 rounded-xl px-1 py-1.5 whitespace-normal focus-visible:ring-primary/50',
              (selected || data.requiredIngredient) &&
                'hover:bg-transparent hover:text-inherit dark:hover:bg-transparent dark:hover:backdrop-filter-none',
            )}
          >
            <span className="line-clamp-2 max-w-full text-xs leading-tight font-semibold wrap-anywhere">
              {data.name}
            </span>
            <span className="flex flex-1 items-center">
              <ResourceIcon id={data.displayItemId} size="sm" />
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent
          ref={details}
          aria-label={data.name}
          side={hasPreview && sideBySide ? 'right' : 'bottom'}
          arrowPadding={6}
          collisionPadding={8}
          updatePositionStrategy={hasPreview ? 'always' : 'optimized'}
          className={cn(
            resourcePopoverClassName,
            'w-fit',
            hasPreview &&
              (sideBySide
                ? 'invisible max-w-[min(16rem,max(0px,calc((100vw-var(--radix-popover-trigger-width))/2-1.5rem)))] data-[side=right]:visible'
                : 'invisible data-[side=bottom]:visible'),
          )}
          onInteractOutside={(event) => {
            if (event.target instanceof Element && preview.current?.contains(event.target)) {
              event.preventDefault()
            }
          }}
          onCloseAutoFocus={(event) => {
            if (closedFromOutside.current) event.preventDefault()
            closedFromOutside.current = false
          }}
          onDoubleClick={(event) => event.stopPropagation()}
        >
          <div
            data-slot="popover-body"
            className={cn(
              'space-y-2 overflow-y-auto rounded-[inherit] p-2.5 wrap-anywhere',
              hasPreview && !sideBySide
                ? 'max-h-[min(calc(var(--radix-popover-content-available-height)-2px),max(0px,calc((100dvh-var(--radix-popover-trigger-height))/2-1.5rem)))]'
                : 'max-h-[calc(var(--radix-popover-content-available-height)-2px)]',
            )}
          >
            <PopoverHeader className="gap-0.5">
              <PopoverTitle>{data.name}</PopoverTitle>
              <PopoverDescription>{data.method}</PopoverDescription>
            </PopoverHeader>
            {data.materials && (
              <dl className="space-y-1 text-sm">
                <dt className="font-medium">{t('materials')}</dt>
                <dd>{data.materials}</dd>
              </dl>
            )}
            {data.recipeNote && <p className="text-sm text-muted-foreground">{data.recipeNote}</p>}
            {data.locations.length > 0 && (
              <ul aria-label={data.locationsLabel} className="space-y-1.5 text-sm">
                {data.locations.map(({ planet, name, dlc, detail }) => (
                  <li key={planet ?? name} className="flex items-center gap-2">
                    <ResourceIcon
                      id={planet ? `planet-${planet}` : undefined}
                      size="sm"
                      fallback={Globe}
                    />
                    <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 wrap-anywhere">
                      <span className="font-medium">
                        {name}
                        {dlc && ' (Glitchwalkers DLC)'}
                      </span>
                      {detail && <span className="text-muted-foreground">{detail}</span>}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <PopoverSurface />
        </PopoverContent>
      </Popover>
      {hasPreview && (
        <Popover open={detailsOpen} onOpenChange={changeDetailsOpen}>
          <PopoverAnchor virtualRef={trigger} />
          <PopoverContent
            ref={preview}
            aria-label={`${data.name} · ${t(model ? 'modelView' : 'resourceAppearance')}`}
            side={sideBySide ? 'left' : 'top'}
            arrowPadding={6}
            collisionPadding={8}
            updatePositionStrategy="always"
            className={cn(
              resourcePopoverClassName,
              'invisible aspect-square touch-none',
              sideBySide
                ? 'w-[min(8.5rem,max(0px,calc((100vw-var(--radix-popover-trigger-width))/2-1.5rem)))] data-[side=left]:visible'
                : 'w-[min(9rem,max(0px,calc((100dvh-var(--radix-popover-trigger-height))/2-1.5rem)))] data-[side=top]:visible',
            )}
            onOpenAutoFocus={(event) => event.preventDefault()}
            onCloseAutoFocus={(event) => event.preventDefault()}
            onInteractOutside={(event) => {
              if (
                event.target instanceof Element &&
                (details.current?.contains(event.target) || trigger.current?.contains(event.target))
              ) {
                event.preventDefault()
              }
            }}
            onDoubleClick={(event) => event.stopPropagation()}
          >
            <div data-slot="popover-body" className="absolute inset-1.5">
              {model ? (
                <ModelViewport
                  source={model}
                  preview={bundledModelPreview(data.itemId)}
                  name={data.name}
                  locale={data.locale}
                  compact
                />
              ) : (
                appearance && (
                  <div className="relative size-full overflow-hidden rounded-md border bg-muted">
                    <ResourcePreviewImage
                      src={appearance}
                      name={data.name}
                      locale={data.locale}
                      compact
                    />
                    <span className="pointer-events-none absolute inset-x-1 bottom-1 rounded-sm bg-muted px-1 text-center text-[10px] leading-tight text-muted-foreground">
                      {t('resourceGameImage')}
                    </span>
                  </div>
                )
              )}
            </div>
            <PopoverSurface />
          </PopoverContent>
        </Popover>
      )}
      {output}
    </Card>
  )
}
