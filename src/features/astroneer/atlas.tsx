import { ClientOnly, useHydrated } from '@tanstack/react-router'
import { createClientOnlyFn } from '@tanstack/react-start'
import { Columns3 } from 'lucide-react'
import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import type { LayoutDirection } from '@/lib/graph-layout'
import { AcquisitionDetails } from './acquisition-details'
import type { Catalog } from './catalog'
import { ItemSearch } from './item-search'
import { LanguageMenu } from './language-menu'
import { getLiveCatalog } from './live-catalog'
import { itemName, type Locale, strings } from './localization'
import { buildPlan } from './plan'
import { buildGraph } from './plan-graph'
import { SourcesMenu } from './sources-menu'
import { ThemeToggle } from './theme-toggle'

const ResourceGraph = lazy(
  createClientOnlyFn(async () => ({ default: (await import('./resource-graph')).ResourceGraph })),
)
const defaultMethods: ReadonlyMap<string, string> = new Map()
const portraitViewport = '(orientation: portrait)'

export function Atlas({
  itemId: targetId,
  locale,
  initialCatalog,
  onLocaleChange,
  showTargetModel,
  onTargetModelClose,
  onTargetChange,
}: {
  itemId: string
  locale: Locale
  initialCatalog: Catalog
  onLocaleChange: (locale: Locale) => void
  showTargetModel: boolean
  onTargetModelClose: () => void
  onTargetChange: (id: string) => void
}) {
  const [liveCatalog, setCatalog] = useState<Catalog>()
  const catalog = liveCatalog?.byId.has(targetId) ? liveCatalog : initialCatalog
  const [catalogOffline, setCatalogOffline] = useState(false)
  const [direction, setDirection] = useState<LayoutDirection>('RIGHT')
  const [view, setView] = useState({ targetId, selected: targetId, methods: defaultMethods })
  const t = strings(locale)

  if (view.targetId !== targetId) {
    setView({ targetId, selected: targetId, methods: defaultMethods })
  }

  useEffect(() => {
    let active = true
    getLiveCatalog().then(
      (result) => {
        if (active) setCatalog(result)
      },
      () => {
        if (active) setCatalogOffline(true)
      },
    )
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const viewport = window.matchMedia(portraitViewport)
    const syncDirection = () => setDirection(viewport.matches ? 'DOWN' : 'RIGHT')
    viewport.addEventListener('change', syncDirection)
    syncDirection()
    return () => viewport.removeEventListener('change', syncDirection)
  }, [])

  const plan = useMemo(
    () => buildPlan(catalog, targetId, view.methods),
    [catalog, targetId, view.methods],
  )
  const hydrated = useHydrated()
  const graph = useMemo(
    () => (hydrated ? buildGraph(catalog, plan, locale) : undefined),
    [hydrated, catalog, plan, locale],
  )
  const selectedNode = graph?.nodes.find(({ id }) => id === view.selected)
  const inspected = plan.get(selectedNode?.data.itemId ?? targetId)

  const guide = (
    <section aria-label={t('graph')} className="min-h-0 flex-1 p-3">
      <h1 className="text-sm font-semibold">{itemName(catalog, targetId, locale)}</h1>
    </section>
  )

  function selectTarget(id: string) {
    if (!catalog.byId.has(id)) return
    if (id === targetId) setView((current) => ({ ...current, selected: id }))
    onTargetChange(id)
  }

  return (
    <main className="flex h-dvh min-h-0 flex-col">
      <header className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 border-b px-3 py-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-4 sm:px-4 md:grid-cols-[minmax(0,1fr)_20rem_minmax(0,1fr)]">
        <span className="truncate font-semibold tracking-tight">Astrograph</span>
        <ItemSearch catalog={catalog} locale={locale} onSelect={selectTarget} />
        <div className="flex items-center justify-self-end gap-1 sm:gap-2">
          <LanguageMenu locale={locale} onChange={onLocaleChange} />
          <span aria-hidden="true" className="hidden h-4 w-px bg-border sm:block" />
          <div className="flex items-center gap-0.5">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={t('verticalLayout')}
              aria-pressed={direction === 'DOWN'}
              title={t('verticalLayout')}
              className="group"
              onClick={() => setDirection((current) => (current === 'RIGHT' ? 'DOWN' : 'RIGHT'))}
            >
              <Columns3
                aria-hidden="true"
                className="group-aria-pressed:rotate-90 motion-safe:transition-header-toggle"
              />
            </Button>
            <ClientOnly>
              <ThemeToggle locale={locale} />
            </ClientOnly>
          </div>
        </div>
      </header>
      <Suspense fallback={guide}>
        {graph ? (
          <ResourceGraph
            graph={graph}
            direction={direction}
            locale={locale}
            targetId={targetId}
            showTargetModel={showTargetModel}
            onTargetModelClose={onTargetModelClose}
            title={itemName(catalog, targetId, locale)}
            selected={selectedNode?.id ?? targetId}
            requiredIngredients={inspected?.inputs}
            onSelect={(id) => setView((current) => ({ ...current, selected: id }))}
            onOpenItem={selectTarget}
            sourceMenu={<SourcesMenu catalog={catalog} locale={locale} inspected={inspected} />}
          />
        ) : (
          guide
        )}
      </Suspense>
      <footer className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2 text-sm">
        {inspected && (
          <AcquisitionDetails
            catalog={catalog}
            locale={locale}
            node={inspected}
            onChangeMethod={(method) => {
              setView((current) => ({
                ...current,
                selected: inspected.item.id,
                methods: new Map(current.methods).set(inspected.item.id, method),
              }))
            }}
          />
        )}
        {catalogOffline && (
          <output className="text-xs text-muted-foreground">{t('bundled')}</output>
        )}
      </footer>
    </main>
  )
}
