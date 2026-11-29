import { Panel, useOptionsStore, useReactFlow, useViewportStore } from '@xyflow/react'
import { Maximize, Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ButtonGroup } from '@/components/ui/button-group'
import type { Locale } from './localization'
import { strings } from './localization'

export const graphPanelButtonClassName =
  'bg-background/50 backdrop-blur-xs hover:bg-accent/50 dark:bg-background/50 dark:hover:bg-accent/50'

export function GraphControls({ locale, onFitView }: { locale: Locale; onFitView: () => void }) {
  const t = strings(locale)
  const { zoomIn, zoomOut } = useReactFlow()
  const minZoom = useOptionsStore((state) => state.minZoom)
  const maxZoom = useOptionsStore((state) => state.maxZoom)
  const atMinZoom = useViewportStore((state) => state.transform[2] <= minZoom)
  const atMaxZoom = useViewportStore((state) => state.transform[2] >= maxZoom)

  return (
    <Panel position="bottom-left" className="m-3">
      <ButtonGroup orientation="vertical" aria-label={t('controls')}>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className={graphPanelButtonClassName}
          aria-label={t('zoomIn')}
          title={t('zoomIn')}
          disabled={atMaxZoom}
          onClick={() => void zoomIn()}
        >
          <Plus aria-hidden="true" />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className={graphPanelButtonClassName}
          aria-label={t('zoomOut')}
          title={t('zoomOut')}
          disabled={atMinZoom}
          onClick={() => void zoomOut()}
        >
          <Minus aria-hidden="true" />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className={graphPanelButtonClassName}
          aria-label={t('fitView')}
          title={t('fitView')}
          onClick={onFitView}
        >
          <Maximize aria-hidden="true" />
        </Button>
      </ButtonGroup>
    </Panel>
  )
}
