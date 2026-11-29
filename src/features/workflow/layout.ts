import type { Edge, Node } from '@xyflow/react'
import { layoutPositions } from '@/lib/graph-layout'

export const STEP_WIDTH = 172
export const STEP_HEIGHT = 56

export async function layoutNodes<N extends Node>(nodes: N[], edges: Edge[], signal: AbortSignal) {
  const dimensions = nodes.map(({ id, width, height }) => ({
    id,
    width: width ?? STEP_WIDTH,
    height: height ?? STEP_HEIGHT,
  }))
  const positions = await layoutPositions(dimensions, edges, 'RIGHT', signal)
  return nodes.map((node) => ({ ...node, position: positions.get(node.id) ?? node.position }))
}
