import { directSources, tradeRecipes } from './acquisition'
import type { Catalog, Item, Recipe } from './catalog'

export type AcquisitionMethod =
  | { id: 'direct'; kind: 'direct' }
  | { id: string; kind: 'recipe'; recipe: Recipe; station: string | undefined }
  | { id: 'unknown'; kind: 'unknown' }

export type PlanItem = {
  item: Item
  method: AcquisitionMethod
  inputs: Map<string, number>
}

function recipeOptions(recipe: Recipe): AcquisitionMethod[] {
  const primary = recipe.stations.includes('smelting-furnace')
    ? 'smelting-furnace'
    : recipe.stations[0]
  return [
    { id: recipe.id, kind: 'recipe', recipe, station: primary },
    ...recipe.stations
      .filter((station) => station !== primary)
      .map((station) => ({
        id: `${recipe.id}:${station}`,
        kind: 'recipe' as const,
        recipe,
        station,
      })),
  ]
}

export function methodsFor(catalog: Catalog, item: Item): AcquisitionMethod[] {
  const options = (catalog.recipesByOutput.get(item.id) ?? []).flatMap(recipeOptions)
  if (directSources[item.id]) options.unshift({ id: 'direct', kind: 'direct' })
  options.push(...tradeRecipes(item.id).flatMap(recipeOptions))
  return options.length ? options : [{ id: 'unknown', kind: 'unknown' }]
}

export function buildPlan(catalog: Catalog, target: string, methods: ReadonlyMap<string, string>) {
  const plan = new Map<string, PlanItem>()

  function visit(id: string) {
    const item = catalog.byId.get(id)
    if (!item || plan.has(id)) return
    const options = methodsFor(catalog, item)
    const method = options.find((option) => option.id === methods.get(id)) ?? options[0]
    const inputs = new Map<string, number>()
    plan.set(id, { item, method, inputs })

    if (method.kind === 'recipe') {
      for (const ingredient of method.recipe.ingredients) {
        const input = ingredient.options.find((option) => catalog.byId.has(option))
        if (input) {
          inputs.set(input, (inputs.get(input) ?? 0) + ingredient.quantity)
          visit(input)
        }
      }
    }
  }

  visit(target)
  return plan
}
