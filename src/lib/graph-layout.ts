import type { Edge, Node } from '@xyflow/react'
import ELK from 'elkjs/lib/elk-api.js'
import workerUrl from 'elkjs/lib/elk-worker.min.js?url'

export type LayoutDirection = 'RIGHT' | 'DOWN'

export async function layoutPositions(
  nodes: Pick<Node, 'id' | 'width' | 'height'>[],
  edges: Pick<Edge, 'id' | 'source' | 'target'>[],
  direction: LayoutDirection,
  signal: AbortSignal,
) {
  await Promise.resolve()
  signal.throwIfAborted()
  const elk = new ELK({ workerUrl })
  const terminate = () => elk.terminateWorker()
  signal.addEventListener('abort', terminate, { once: true })
  try {
    const graph = await elk.layout({
      id: 'workflow',
      layoutOptions: {
        'elk.algorithm': 'layered',
        'elk.direction': direction,
        'elk.layered.spacing.nodeNodeBetweenLayers': '52',
        'elk.spacing.nodeNode': '28',
      },
      children: nodes.map(({ id, width, height }) => ({
        id,
        width,
        height,
      })),
      edges: edges.map(({ id, source, target }) => ({ id, sources: [source], targets: [target] })),
    })

    return new Map(graph.children?.map(({ id, x, y }) => [id, { x: x ?? 0, y: y ?? 0 }]))
  } finally {
    signal.removeEventListener('abort', terminate)
    if (!signal.aborted) terminate()
  }
}
