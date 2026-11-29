import {
  Background,
  BackgroundVariant,
  BaseEdge,
  EdgeLabelRenderer,
  type EdgeProps,
  getSmoothStepPath,
  MarkerType,
  Panel,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  useReactFlowStoreApi,
} from '@xyflow/react'
import {
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import type { LayoutDirection } from '@/lib/graph-layout'
import { GraphControls, graphPanelButtonClassName } from './graph-controls'
import { type Locale, strings } from './localization'
import type { Graph } from './plan-graph'
import { ResourceDetails, ResourceCard } from './resource-card'
import { ResourceIcon } from './resource-icon'
import { ResourceModelDialog } from './resource-model-dialog'
import { useResourceLayout } from './use-resource-layout'

const fitPadding = { top: '72px', right: '44px', bottom: '44px', left: '44px' } as const
const handlePositions = {
  RIGHT: { sourcePosition: Position.Right, targetPosition: Position.Left },
  DOWN: { sourcePosition: Position.Bottom, targetPosition: Position.Top },
}
const defaultEdgeOptions = {
  type: 'resource',
  selectable: false,
  focusable: false,
  markerEnd: { type: MarkerType.ArrowClosed, width: 15, height: 15 },
}

const nodeTypes = { resource: ResourceCard }

function ResourceEdge(props: EdgeProps) {
  const { id, label, markerStart, markerEnd, interactionWidth, style } = props
  const [path, labelX, labelY] = getSmoothStepPath(props)

  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        markerStart={markerStart}
        markerEnd={markerEnd}
        interactionWidth={interactionWidth}
        style={style}
      />
      {label != null && (
        <EdgeLabelRenderer>
          <span
            data-slot="edge-quantity"
            className="absolute grid aspect-square w-max min-w-6 place-items-center rounded-sm bg-background px-1.5 text-[10px] leading-none font-medium text-foreground tabular-nums"
            style={{ transform: `translate(${labelX}px, ${labelY}px) translate(-50%, -50%)` }}
          >
            {label}
          </span>
        </EdgeLabelRenderer>
      )}
    </>
  )
}

const edgeTypes = { resource: ResourceEdge }

type GraphProps = {
  graph: Graph
  direction: LayoutDirection
  locale: Locale
  targetId: string
  title: string
  selected: string
  requiredIngredients?: ReadonlyMap<string, number>
  onSelect: (id: string) => void
  onOpenItem: (id: string) => void
  showTargetModel: boolean
  onTargetModelClose: () => void
  sourceMenu: ReactNode
}

export function ResourceGraph(props: GraphProps) {
  const layout = useResourceLayout(props.graph, props.direction)
  const targetHeading = useRef<HTMLHeadingElement>(null)

  return (
    <>
      <ReactFlowProvider key={props.direction}>
        <Canvas {...props} layout={layout} targetHeading={targetHeading} />
      </ReactFlowProvider>
      {props.showTargetModel && (
        <ResourceModelDialog
          id={props.targetId}
          name={props.title}
          locale={props.locale}
          open={props.showTargetModel}
          onOpenChange={(open) => {
            if (!open) props.onTargetModelClose()
          }}
          restoreFocus={() => targetHeading.current?.focus({ preventScroll: true })}
        />
      )}
    </>
  )
}

function Canvas({
  graph,
  direction,
  locale,
  targetId,
  title,
  selected,
  requiredIngredients,
  onSelect,
  onOpenItem,
  sourceMenu,
  layout,
  targetHeading,
}: GraphProps & {
  layout: ReturnType<typeof useResourceLayout>
  targetHeading: RefObject<HTMLHeadingElement | null>
}) {
  const { fitView } = useReactFlow()
  const { viewportStore } = useReactFlowStoreApi()
  const t = strings(locale)
  const [openDetails, setOpenDetails] = useState<{ id: string; targetId: string }>()
  const setNodeOpen = useCallback(
    (id: string, open: boolean) => {
      setOpenDetails((current) => {
        if (open) return { id, targetId }
        return current?.id === id && current.targetId === targetId ? undefined : current
      })
    },
    [targetId],
  )
  const resourceDetails = useMemo(
    () => ({
      openId: openDetails?.targetId === targetId ? openDetails.id : undefined,
      setOpen: setNodeOpen,
    }),
    [openDetails, setNodeOpen, targetId],
  )
  const { currentLayout, layoutFailed, retry } = layout
  const nodes = useMemo(() => {
    if (!currentLayout) return []
    return graph.nodes.map((node) => ({
      ...node,
      ...handlePositions[direction],
      position: currentLayout.positions.get(node.id) ?? node.position,
      selected: node.id === selected,
      data:
        node.data.kind === 'item' && node.id !== selected && requiredIngredients?.has(node.id)
          ? { ...node.data, requiredIngredient: true }
          : node.data,
    }))
  }, [currentLayout, direction, graph.nodes, requiredIngredients, selected])

  const fitGraph = useCallback(() => {
    const { width, height } = viewportStore.getState()
    const shortestSide = Math.min(width, height)
    const maxZoom = Math.max(1, Math.min(2, shortestSide / 660))
    void fitView({ padding: fitPadding, maxZoom })
  }, [fitView, viewportStore])

  useEffect(() => {
    if (currentLayout) fitGraph()
  }, [currentLayout, fitGraph])

  const arranging = !currentLayout && !layoutFailed

  return (
    <section aria-label={t('graph')} className="min-h-0 flex-1">
      <ResourceDetails value={resourceDetails}>
        <ReactFlow
          className="[--xy-edge-stroke:var(--primary)]"
          proOptions={{ hideAttribution: true }}
          nodes={nodes}
          edges={currentLayout ? graph.edges : []}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          defaultEdgeOptions={defaultEdgeOptions}
          defaultMarkerColor={null}
          onNodesChange={(changes) => {
            const selected = changes.getByType('select').find((change) => change.selected)
            if (selected) onSelect(selected.id)
          }}
          onNodeClick={(_, node) => onSelect(node.id)}
          onPaneClick={() => setOpenDetails(undefined)}
          onNodeDoubleClick={(event, node) => {
            event.stopPropagation()
            onOpenItem(node.data.displayItemId)
          }}
          nodesConnectable={false}
          nodesDraggable={false}
          deleteKeyCode={null}
          minZoom={0.05}
        >
          <Background
            variant={BackgroundVariant.Cross}
            gap={24}
            lineWidth={0.6}
            bgColor="var(--background)"
            color="color-mix(in oklab, var(--foreground) 10%, transparent)"
          />
          <GraphControls locale={locale} onFitView={fitGraph} />
          <Panel position="top-left" className="m-3 max-w-[calc(100%-1.5rem)]">
            <Card className="bg-card/50 py-1.5 shadow-none backdrop-blur-xs">
              <CardContent className="flex items-center gap-2 px-3">
                <ResourceIcon id={targetId} size="sm" />
                <h1
                  ref={targetHeading}
                  tabIndex={-1}
                  className="text-sm font-semibold wrap-anywhere"
                >
                  {title}
                </h1>
              </CardContent>
            </Card>
          </Panel>
          <Panel position="bottom-right" className="m-3">
            {sourceMenu}
          </Panel>
          {arranging && (
            <output className="pointer-events-none absolute inset-0 z-5 grid place-items-center px-4 text-center text-sm text-muted-foreground">
              {t('arranging')}
            </output>
          )}
          {layoutFailed && (
            <Panel position="top-center" className="flex items-center gap-2">
              <span role="alert" className="text-sm text-destructive">
                {t('layoutError')}
              </span>
              <Button
                variant="outline"
                size="sm"
                className={graphPanelButtonClassName}
                onClick={retry}
              >
                {t('retry')}
              </Button>
            </Panel>
          )}
        </ReactFlow>
      </ResourceDetails>
    </section>
  )
}
