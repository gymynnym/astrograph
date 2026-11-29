import { Columns3 } from 'lucide-react'
import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import type { LayoutDirection } from '@/lib/graph-layout'
import { AcquisitionDetails } from './acquisition-details'
import { bundledCatalog, canonicalItemId } from './catalog'
import { ItemSearch } from './item-search'
import { LanguageMenu } from './language-menu'
import { getLiveCatalog } from './live-catalog'
import { applyLocale, initialLocale, itemName, strings } from './localization'
import { buildPlan } from './plan'
import { buildGraph } from './plan-graph'
import { ResourceGraph } from './resource-graph'
import { SourcesMenu } from './sources-menu'
import { ThemeToggle } from './theme-toggle'

const defaultTarget = 'steel'
const defaultMethods: ReadonlyMap<string, string> = new Map()
const portraitViewport = '(orientation: portrait)'

export function Atlas({
  itemId = defaultTarget,
  showTargetModel,
  onTargetModelClose,
  onTargetChange,
}: {
  itemId?: string
  showTargetModel: boolean
  onTargetModelClose: () => void
  onTargetChange: (id: string) => void
}) {
  const [locale, setLocale] = useState(initialLocale)
  const [catalog, setCatalog] = useState(bundledCatalog)
  const [catalogOffline, setCatalogOffline] = useState(false)
  const [direction, setDirection] = useState<LayoutDirection>(() =>
    window.matchMedia(portraitViewport).matches ? 'DOWN' : 'RIGHT',
  )
  const requestedId = canonicalItemId(itemId)
  const targetId = catalog.byId.has(requestedId) ? requestedId : defaultTarget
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

  useLayoutEffect(() => applyLocale(locale), [locale])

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
  const graph = useMemo(() => buildGraph(catalog, plan, locale), [catalog, plan, locale])
  const selectedNode = graph.nodes.find(({ id }) => id === view.selected)
  const inspected = plan.get(selectedNode?.data.itemId ?? targetId)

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
          <LanguageMenu locale={locale} onChange={setLocale} />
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
            <ThemeToggle locale={locale} />
          </div>
        </div>
      </header>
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
