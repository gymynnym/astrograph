import { cn } from 'cn'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { type Locale, strings } from './localization'
import type { ResourceModelScene } from './resource-model-scene'

type ModelSource = File | string

const placeholderClassName = 'absolute inset-0 bg-foreground/10 motion-reduce:animate-none'

export function ResourcePreviewImage({
  src,
  name,
  locale,
  compact = false,
  onError,
}: {
  src: string
  name: string
  locale: Locale
  compact?: boolean
  onError?: () => void
}) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const t = strings(locale)
  const showSkeleton = compact && status === 'loading'

  if (status === 'error') {
    return (
      <span
        role="alert"
        className="absolute inset-0 grid place-items-center p-2 text-center text-xs text-muted-foreground"
      >
        {t('resourceImageError')}
      </span>
    )
  }

  return (
    <>
      {showSkeleton && (
        <>
          <Skeleton className={placeholderClassName} aria-hidden="true" />
          <output className="sr-only">{t('resourceImageLoading')}</output>
        </>
      )}
      <img
        src={src}
        alt={name}
        className={cn('absolute inset-0 size-full object-contain', showSkeleton && 'invisible')}
        onLoad={() => setStatus('ready')}
        onError={() => {
          setStatus('error')
          onError?.()
        }}
      />
    </>
  )
}

export function ModelViewport({
  source,
  preview,
  baseColor,
  name,
  locale,
  compact = false,
}: {
  source: ModelSource
  preview?: string
  baseColor?: number
  name: string
  locale: Locale
  compact?: boolean
}) {
  const host = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const scene = useRef<ResourceModelScene>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'unsupported' | 'error'>('loading')
  const [previewFailed, setPreviewFailed] = useState(false)
  const [softwareOnly, setSoftwareOnly] = useState(false)
  const t = strings(locale)
  const ready = status === 'ready'
  const showPreview = preview && !previewFailed && !ready
  const notes = {
    loading: 'modelLoading',
    ready: 'modelControls',
    unsupported: showPreview ? 'modelStillPreview' : 'modelRendererUnavailable',
    error: showPreview ? 'modelStillPreview' : 'modelError',
  } as const

  useEffect(() => {
    const wrapper = host.current
    const surface = canvas.current
    if (!wrapper || !surface) return
    const request = new AbortController()
    let graphics: WebGL2RenderingContext | null = null
    const switchToSoftware = () => {
      setStatus('loading')
      setSoftwareOnly(true)
    }
    surface.addEventListener('webglcontextlost', switchToSoftware)

    async function readModel() {
      if (source instanceof File) return source.arrayBuffer()
      const response = await fetch(source, { signal: request.signal })
      if (!response.ok) throw new Error(`STL responded with HTTP ${response.status}`)
      return response.arrayBuffer()
    }

    async function loadModel() {
      // Let an immediately superseded effect clean up before creating a graphics context.
      await Promise.resolve()
      if (request.signal.aborted || !surface || !wrapper) return
      if (!softwareOnly) {
        try {
          graphics = surface.getContext('webgl2', { alpha: true, antialias: true })
        } catch {
          // Some browsers reject context creation instead of returning null.
        }
      }
      const context = graphics ?? surface.getContext('2d')
      if (!context) {
        setStatus('unsupported')
        return
      }
      const { maxModelBytes, mountResourceModel, WebGLModelError } =
        await import('./resource-model-scene')
      if (request.signal.aborted) return
      if (source instanceof File && source.size > maxModelBytes) throw new Error('STL too large')
      const data = await readModel()
      if (request.signal.aborted) return
      if (graphics?.isContextLost()) {
        switchToSoftware()
        return
      }
      function handleRenderError() {
        if (graphics) switchToSoftware()
        else setStatus('error')
      }

      try {
        scene.current = mountResourceModel(
          wrapper,
          surface,
          context,
          data,
          baseColor,
          handleRenderError,
        )
        setStatus('ready')
      } catch (error) {
        if (!(error instanceof WebGLModelError)) throw error
        handleRenderError()
      }
    }

    void loadModel().catch(() => {
      if (!request.signal.aborted) setStatus('error')
    })

    return () => {
      request.abort()
      surface.removeEventListener('webglcontextlost', switchToSoftware)
      if (scene.current) scene.current.dispose()
      else graphics?.getExtension('WEBGL_lose_context')?.loseContext()
      scene.current = null
    }
  }, [source, baseColor, softwareOnly])

  const caption = (
    <p
      role={ready ? undefined : !showPreview && status !== 'loading' ? 'alert' : 'status'}
      className={cn(
        'text-muted-foreground',
        compact
          ? 'pointer-events-none absolute inset-0 grid place-items-center p-2 text-center text-xs'
          : 'pl-0.5 text-sm',
        compact && status === 'loading' && 'sr-only',
        compact &&
          showPreview &&
          status !== 'loading' &&
          'inset-x-1 top-auto bottom-1 rounded-sm bg-muted p-1 text-[10px] leading-tight',
      )}
    >
      {t(notes[status])}
    </p>
  )

  return (
    <>
      {!compact && caption}
      <div
        ref={host}
        className={cn(
          'relative overflow-hidden rounded-md border bg-muted',
          compact ? 'size-full' : 'h-[min(55dvh,22rem)]',
        )}
      >
        {showPreview && (
          <ResourcePreviewImage
            src={preview}
            name={name}
            locale={locale}
            compact={compact}
            onError={() => setPreviewFailed(true)}
          />
        )}
        {compact && status === 'loading' && !showPreview && (
          <Skeleton className={placeholderClassName} aria-hidden="true" />
        )}
        <canvas
          key={softwareOnly ? 'software' : 'graphics'}
          ref={canvas}
          role="img"
          aria-label={t('modelView')}
          aria-hidden={!ready}
          tabIndex={ready ? 0 : -1}
          onContextMenu={(event) => event.preventDefault()}
          className="block size-full cursor-grab touch-none select-none [-webkit-touch-callout:none] rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset active:cursor-grabbing aria-hidden:invisible"
        />
        {compact && !ready && caption}
        {ready && (
          <div
            className={cn(
              'absolute flex gap-1 pointer-fine:hidden',
              compact ? 'bottom-1 left-1' : 'bottom-2 left-2',
            )}
          >
            <Button
              type="button"
              size={compact ? 'icon-xs' : 'icon-sm'}
              variant="outline"
              aria-label={t('rotateModelLeft')}
              onClick={() => scene.current?.rotate(-Math.PI / 6)}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button
              type="button"
              size={compact ? 'icon-xs' : 'icon-sm'}
              variant="outline"
              aria-label={t('rotateModelRight')}
              onClick={() => scene.current?.rotate(Math.PI / 6)}
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        )}
        {ready && (
          <Button
            type="button"
            size={compact ? 'icon-xs' : 'icon-sm'}
            variant="outline"
            aria-label={t('resetModelView')}
            title={t('resetModelView')}
            className={compact ? 'absolute right-1 bottom-1' : 'absolute right-2 bottom-2'}
            onClick={() => scene.current?.reset()}
          >
            <RotateCcw aria-hidden="true" />
          </Button>
        )}
      </div>
    </>
  )
}
