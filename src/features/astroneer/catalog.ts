import catalogSnapshot from './data/catalog.json'
import { wikiItems, wikiRecipeNotes, wikiRecipes } from './data/wiki-catalog'

export type Item = {
  id: string
  name: string
  raw: boolean
}

export type Ingredient = { quantity: number; options: string[] }

export type Recipe = {
  id: string
  name: string
  alternate: boolean
  outputs: { item: string; quantity: number }[]
  ingredients: Ingredient[]
  stations: string[]
  note?:
    | 'breakdownRecipe'
    | 'cheerRecipe'
    | 'composterSoil'
    | 'intermodalMission'
    | 'decryptedFaultFinder'
    | 'megastructureAnchor'
}

type CatalogData = { items: Item[]; recipes: Recipe[] }

export type Catalog = {
  items: Item[]
  byId: ReadonlyMap<string, Item>
  recipesByOutput: ReadonlyMap<string, Recipe[]>
}

export const itemAliases = new Map([['small-solar-panel', 'small-solar']])

export function canonicalItemId(id: string) {
  return itemAliases.get(id) ?? id
}

export function indexCatalog({ items, recipes }: CatalogData): Catalog {
  const byId = new Map<string, Item>()
  for (const item of [...wikiItems, ...items]) {
    const id = canonicalItemId(item.id)
    if (id === item.id || !byId.has(id)) byId.set(id, { ...item, id })
  }

  const recipesById = new Map([...wikiRecipes, ...recipes].map((recipe) => [recipe.id, recipe]))
  const recipesByOutput = new Map<string, Recipe[]>()

  for (const entry of recipesById.values()) {
    const recipe: Recipe = {
      ...entry,
      note: entry.note ?? wikiRecipeNotes[entry.id],
      outputs: entry.outputs.map((output) => ({ ...output, item: canonicalItemId(output.item) })),
      ingredients: entry.ingredients.map((ingredient) => ({
        ...ingredient,
        options: ingredient.options.map(canonicalItemId),
      })),
      stations: entry.stations.map(canonicalItemId),
    }
    for (const output of recipe.outputs) {
      const existing = recipesByOutput.get(output.item)
      if (existing) existing.push(recipe)
      else recipesByOutput.set(output.item, [recipe])
    }
  }

  for (const options of recipesByOutput.values()) {
    options.sort((a, b) => Number(a.alternate) - Number(b.alternate))
  }

  return { items: [...byId.values()], byId, recipesByOutput }
}

export const bundledCatalog = indexCatalog(catalogSnapshot)
