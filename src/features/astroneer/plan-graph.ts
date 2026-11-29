import type { Edge, Node } from '@xyflow/react'
import type { ItemLocation } from './acquisition'
import { methodName, locationsFor, formatRecipeInputs } from './acquisition-labels'
import type { Catalog } from './catalog'
import { itemName, strings, type Locale } from './localization'
import type { PlanItem } from './plan'

const nodeSizes = {
  item: { width: 76, height: 76 },
  station: { width: 112, height: 34 },
}

export type ResourceNode = Node<
  {
    name: string
    itemId: string
    displayItemId: string
    hasInputs: boolean
    hasOutputs: boolean
  } & (
    | {
        kind: 'item'
        method: string
        materials: string
        requiredIngredient?: boolean
        recipeNote?: string
        locations: ItemLocation[]
        locationsLabel: string
        locale: Locale
      }
    | { kind: 'station' }
  ),
  'resource'
>

export type Graph = { nodes: ResourceNode[]; edges: Edge[] }

function resourceNode(id: string, data: ResourceNode['data']): ResourceNode {
  return {
    id,
    data,
    type: 'resource',
    className: 'nopan',
    position: { x: 0, y: 0 },
    ...nodeSizes[data.kind],
    ariaLabel: data.name,
  }
}

export function buildGraph(
  catalog: Catalog,
  plan: ReadonlyMap<string, PlanItem>,
  locale: Locale,
): Graph {
  const nodes: Graph['nodes'] = []
  const edges: Graph['edges'] = []
  const ingredients = new Set(Array.from(plan.values()).flatMap(({ inputs }) => [...inputs.keys()]))
  const format = new Intl.NumberFormat(locale)
  const t = strings(locale)
  const locationsLabel = t('locations')
  const addEdge = (source: string, target: string, quantity = 1) =>
    edges.push({
      id: `${source}->${target}`,
      source,
      target,
      label: quantity !== 1 ? `×${format.format(quantity)}` : undefined,
    })

  for (const entry of plan.values()) {
    const { item, method, inputs } = entry
    const station = method.kind === 'recipe' ? method.station : undefined
    nodes.push(
      resourceNode(item.id, {
        kind: 'item',
        itemId: item.id,
        displayItemId: item.id,
        name: itemName(catalog, item.id, locale),
        method: methodName(catalog, item.id, method, locale),
        materials: formatRecipeInputs(catalog, inputs, locale, format),
        recipeNote:
          method.kind === 'recipe' && method.recipe.note ? t(method.recipe.note) : undefined,
        locations: locationsFor(entry, locale),
        locationsLabel,
        locale,
        hasInputs: Boolean(station) || inputs.size > 0,
        hasOutputs: ingredients.has(item.id),
      }),
    )

    let inputTarget = item.id
    if (station && method.kind === 'recipe') {
      inputTarget = `station:${item.id}`
      nodes.push(
        resourceNode(inputTarget, {
          kind: 'station',
          itemId: item.id,
          displayItemId: station,
          name: itemName(catalog, station, locale),
          hasInputs: inputs.size > 0,
          hasOutputs: true,
        }),
      )
      const output = method.recipe.outputs.find(({ item: outputId }) => outputId === item.id)
      addEdge(inputTarget, item.id, output?.quantity)
    }

    for (const [source, quantity] of inputs) addEdge(source, inputTarget, quantity)
  }

  return { nodes, edges }
}
