import {
  Background,
  Controls,
  type Edge,
  Handle,
  MarkerType,
  type Node,
  type NodeProps,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useNodesState,
  useReactFlow,
} from '@xyflow/react'
import { Check, GitBranch, Inbox, LayoutGrid, ListTree, RotateCcw } from 'lucide-react'
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { createLayoutEngine, layoutNodes, STEP_HEIGHT, STEP_WIDTH } from './layout'
import { StepForm } from './step-form'

const stepIcons = {
  intake: Inbox,
  review: GitBranch,
  approve: Check,
  revise: RotateCcw,
  custom: ListTree,
}

type StepNode = Node<{ label: string; kind: keyof typeof stepIcons }, 'step'>

function step(
  id: string,
  label: string,
  kind: StepNode['data']['kind'],
  x: number,
  y: number,
): StepNode {
  return {
    id,
    type: 'step',
    ariaLabel: label,
    data: { label, kind },
    position: { x, y },
    width: STEP_WIDTH,
    height: STEP_HEIGHT,
  }
}

function connection(source: string, target: string): Edge {
  return { id: `${source}-${target}`, source, target }
}

const initialGraph = {
  nodes: [
    step('intake', '요청 접수', 'intake', 0, 42),
    step('review', '요청 검토', 'review', 224, 42),
    step('approve', '승인', 'approve', 448, 0),
    step('revise', '수정 요청', 'revise', 448, 84),
  ],
  edges: [
    connection('intake', 'review'),
    connection('review', 'approve'),
    connection('review', 'revise'),
  ],
}

function WorkflowStep({ data, selected }: NodeProps<StepNode>) {
  const Icon = stepIcons[data.kind]

  return (
    <div
      data-selected={selected}
      className="flex h-full items-center gap-3 rounded-xl border bg-card px-3 shadow-xs data-[selected=true]:border-ring data-[selected=true]:ring-2 data-[selected=true]:ring-ring/25"
    >
      {data.kind !== 'intake' && <Handle type="target" position={Position.Left} />}
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent text-primary">
        <Icon aria-hidden="true" className="size-4" />
      </span>
      <span className="truncate text-sm font-medium" title={data.label}>
        {data.label}
      </span>
      <Handle type="source" position={Position.Right} />
    </div>
  )
}

const nodeTypes = { step: WorkflowStep }
const edgeOptions = {
  type: 'smoothstep',
  markerEnd: { type: MarkerType.ArrowClosed },
}
const fitOptions = { padding: '24px' as const, maxZoom: 1 }

export function WorkflowEditor() {
  return (
    <ReactFlowProvider>
      <WorkflowCanvas />
    </ReactFlowProvider>
  )
}

function WorkflowCanvas() {
  const [graph, setGraph] = useState(initialGraph)
  const [nodes, setNodes, onNodesChange] = useNodesState(graph.nodes)
  const [layoutError, setLayoutError] = useState(false)
  const layoutToFit = useRef<StepNode[] | null>(null)
  const { fitView } = useReactFlow()
  const fitLayout = useEffectEvent(() => {
    void fitView(fitOptions)
  })

  useEffect(() => {
    let active = true
    let elk: ReturnType<typeof createLayoutEngine> | undefined

    async function arrange() {
      try {
        elk = createLayoutEngine()
        const arrangedNodes = await layoutNodes(elk, graph.nodes, graph.edges)

        if (active) {
          layoutToFit.current = arrangedNodes
          setNodes(arrangedNodes)
          setLayoutError(false)
        }
      } catch {
        if (active) setLayoutError(true)
      }
    }

    void arrange()

    return () => {
      active = false
      elk?.terminateWorker()
    }
  }, [graph, setNodes])

  useEffect(() => {
    if (layoutToFit.current === nodes) {
      layoutToFit.current = null
      fitLayout()
    }
  }, [nodes])

  function addStep(label: string, source: string) {
    const sourceNode = nodes.find((node) => node.id === source)
    if (!sourceNode) return

    const id = `step-${crypto.randomUUID()}`
    const node = step(id, label, 'custom', sourceNode.position.x + 224, sourceNode.position.y + 84)

    setNodes((current) => [...current, node])
    setGraph((current) => ({
      nodes: [...current.nodes, node],
      edges: [...current.edges, connection(source, id)],
    }))
  }

  return (
    <>
      <div className="mb-7 space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">요청 검토 워크플로</h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          요청 접수부터 검토 결과까지의 흐름을 그립니다.
        </p>
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <section
          aria-labelledby="canvas-heading"
          className="min-w-0 overflow-hidden rounded-2xl border bg-card shadow-xs"
        >
          <div className="flex items-center justify-between gap-4 border-b px-4 py-3 sm:px-5">
            <h2 id="canvas-heading" className="text-sm font-semibold">
              워크플로 캔버스
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setGraph(({ edges }) => ({ nodes, edges }))}
            >
              <LayoutGrid aria-hidden="true" /> 자동 정렬
            </Button>
          </div>
          <div className="h-80 min-h-72 bg-muted/50 sm:h-[min(60vh,33rem)]">
            <ReactFlow
              nodes={nodes}
              edges={graph.edges}
              nodeTypes={nodeTypes}
              defaultEdgeOptions={edgeOptions}
              onNodesChange={onNodesChange}
              nodesConnectable={false}
              deleteKeyCode={null}
              zoomOnScroll={false}
              minZoom={0.2}
              fitView
              fitViewOptions={fitOptions}
            >
              <Background gap={20} size={1.2} color="var(--input)" />
              <Controls showInteractive={false} style={{ margin: 12 }} />
            </ReactFlow>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs text-muted-foreground sm:px-5">
            <p aria-live="polite">
              단계 {graph.nodes.length}개 · 연결 {graph.edges.length}개
            </p>
            {layoutError && (
              <p role="alert" className="text-destructive">
                자동 정렬에 실패했습니다.
              </p>
            )}
          </div>
        </section>
        <StepForm
          steps={graph.nodes.map(({ id, data }) => ({ id, label: data.label }))}
          onAdd={addStep}
        />
      </div>
    </>
  )
}
