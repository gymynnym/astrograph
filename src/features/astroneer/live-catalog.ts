import { indexCatalog, type Catalog } from './catalog'

const api = 'https://craftgenie.io/api/v1/games/astroneer'

type ItemReference = { item: string; name: string }

type ApiItem = ItemReference & { raw: boolean }

type ApiRecipe = {
  id: string
  key: string
  name: string
  alternate: boolean
  outputs: (ItemReference & { quantity: number })[]
  slots: { quantity: number; options: ItemReference[] }[]
  methods: { station: ItemReference }[]
}

type Page<T> = { items: T[]; total: number; limit: number }

async function readPage<T>(endpoint: string, page: number, signal: AbortSignal): Promise<Page<T>> {
  const response = await fetch(`${api}/${endpoint}?limit=100&page=${page}`, { signal })
  if (!response.ok) throw new Error(`CraftGenie returned HTTP ${response.status}`)
  const data: Page<T> = await response.json()
  if (
    !Array.isArray(data.items) ||
    !Number.isInteger(data.limit) ||
    data.limit < 1 ||
    !Number.isInteger(data.total) ||
    data.total < data.items.length
  ) {
    throw new Error('Invalid CraftGenie catalog page')
  }
  return data
}

async function readList<T>(endpoint: string, signal: AbortSignal) {
  const first = await readPage<T>(endpoint, 1, signal)
  const remaining = await Promise.all(
    Array.from({ length: Math.ceil(first.total / first.limit) - 1 }, (_, index) =>
      readPage<T>(endpoint, index + 2, signal),
    ),
  )
  const items = [first, ...remaining].flatMap((page) => page.items)
  if (items.length !== first.total) throw new Error('Incomplete CraftGenie catalog page list')
  return items
}

export async function loadCatalog(): Promise<Catalog> {
  const signal = AbortSignal.timeout(8_000)
  const [items, recipes] = await Promise.all([
    readList<ApiItem>('items', signal),
    readList<ApiRecipe>('recipes', signal),
  ])
  const catalog = indexCatalog({
    items: items.map(({ item, name, raw }) => ({ id: item, name, raw })),
    recipes: recipes.map((recipe) => ({
      id: recipe.key ?? recipe.id,
      name: recipe.name,
      alternate: recipe.alternate,
      outputs: recipe.outputs.map(({ item, quantity }) => ({ item, quantity })),
      ingredients: recipe.slots.map(({ quantity, options }) => ({
        quantity,
        options: options.map(({ item }) => item),
      })),
      stations: recipe.methods.map(({ station }) => station.item),
    })),
  })
  if (!catalog.byId.has('steel')) throw new Error('Incomplete CraftGenie catalog')
  return catalog
}

let liveCatalog: Promise<Catalog> | undefined

export function getLiveCatalog() {
  liveCatalog ??= loadCatalog().catch((error: unknown) => {
    liveCatalog = undefined
    throw error
  })
  return liveCatalog
}
