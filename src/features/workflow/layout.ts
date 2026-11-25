import type { Edge, Node } from '@xyflow/react'
import ELK from 'elkjs/lib/elk-api.js'
import workerUrl from 'elkjs/lib/elk-worker.min.js?url'

export const STEP_WIDTH = 172
export const STEP_HEIGHT = 56

export function createLayoutEngine() {
  return new ELK({ workerUrl })
}

export async function layoutNodes<N extends Node>(
  elk: InstanceType<typeof ELK>,
  nodes: N[],
  edges: Edge[],
) {
  const graph = await elk.layout({
    id: 'workflow',
    layoutOptions: {
      'elk.algorithm': 'layered',
      'elk.direction': 'RIGHT',
      'elk.layered.spacing.nodeNodeBetweenLayers': '52',
      'elk.spacing.nodeNode': '28',
    },
    children: nodes.map(({ id }) => ({ id, width: STEP_WIDTH, height: STEP_HEIGHT })),
    edges: edges.map(({ id, source, target }) => ({ id, sources: [source], targets: [target] })),
  })

  const positions = new Map(graph.children?.map(({ id, x, y }) => [id, { x: x ?? 0, y: y ?? 0 }]))

  return nodes.map((node) => ({ ...node, position: positions.get(node.id) ?? node.position }))
}
