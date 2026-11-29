import type { Edge } from '@xyflow/react'
import { useEffect, useMemo, useState } from 'react'
import { type LayoutDirection, layoutPositions } from '@/lib/graph-layout'
import type { Graph, ResourceNode } from './plan-graph'

type LayoutInput = {
  nodes: Pick<ResourceNode, 'id' | 'width' | 'height'>[]
  edges: Pick<Edge, 'id' | 'source' | 'target'>[]
}
type ResourceLayout = { key: string; positions: ReadonlyMap<string, ResourceNode['position']> }
type LayoutCache = Partial<Record<LayoutDirection, ResourceLayout>>

function layoutKey(graph: Graph) {
  const input: LayoutInput = {
    nodes: graph.nodes
      .map(({ id, width, height }) => ({ id, width, height }))
      .sort((a, b) => a.id.localeCompare(b.id)),
    edges: graph.edges
      .map(({ id, source, target }) => ({ id, source, target }))
      .sort((a, b) => a.id.localeCompare(b.id)),
  }
  return JSON.stringify(input)
}

export function useResourceLayout(graph: Graph, direction: LayoutDirection) {
  const [attempt, setAttempt] = useState(0)
  const key = useMemo(() => layoutKey(graph), [graph])
  const [cache, setCache] = useState<LayoutCache>({})
  const cached = cache[direction]
  const currentLayout = cached?.key === key ? cached : undefined
  const [failed, setFailed] = useState<{
    direction: LayoutDirection
    key: string
    attempt: number
  }>()

  useEffect(() => {
    if (currentLayout) return

    const request = new AbortController()

    async function arrange() {
      try {
        const { nodes, edges }: LayoutInput = JSON.parse(key)
        const positions = await layoutPositions(nodes, edges, direction, request.signal)
        if (!request.signal.aborted) {
          const nextLayout = { key, positions }
          setCache((previous) => ({ ...previous, [direction]: nextLayout }))
          setFailed(undefined)
        }
      } catch {
        if (!request.signal.aborted) setFailed({ direction, key, attempt })
      }
    }

    void arrange()
    return () => request.abort()
  }, [key, direction, attempt, currentLayout])

  return {
    currentLayout,
    layoutFailed:
      failed?.direction === direction && failed.key === key && failed.attempt === attempt,
    retry: () => setAttempt((current) => current + 1),
  }
}
