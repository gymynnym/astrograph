import { directSources, itemLocations } from './acquisition'
import type { Catalog } from './catalog'
import { itemName, type Locale, strings } from './localization'
import type { AcquisitionMethod, PlanItem } from './plan'

export function methodName(
  catalog: Catalog,
  id: string,
  method: AcquisitionMethod,
  locale: Locale,
) {
  const t = strings(locale)
  if (method.kind === 'direct') return t(directSources[id]?.method ?? 'gather')
  if (method.kind === 'recipe') {
    const { station, recipe } = method
    if (!station) return recipe.name
    const name = itemName(catalog, station, locale)
    const currency = recipe.id.startsWith('wiki-trade-')
      ? recipe.ingredients[0]?.options[0]
      : undefined
    return currency ? `${name} · ${itemName(catalog, currency, locale)}` : name
  }
  return t('unavailable')
}

export function locationsFor({ item, method }: PlanItem, locale: Locale) {
  const involvesCollection =
    method.kind === 'direct' ||
    (method.kind === 'recipe' && method.station === 'atmospheric-condenser')
  return involvesCollection ? itemLocations(item.id, locale) : []
}

export function formatRecipeInputs(
  catalog: Catalog,
  inputs: PlanItem['inputs'],
  locale: Locale,
  format: Intl.NumberFormat,
) {
  const t = strings(locale)
  return Array.from(inputs, ([id, count]) => {
    const name = itemName(catalog, id, locale)
    const quantity = format.format(count)
    const atmospheric = catalog.recipesByOutput
      .get(id)
      ?.some(({ stations }) => stations.includes('atmospheric-condenser'))
    return atmospheric
      ? `${name} ${quantity} ${t(count === 1 ? 'gasUnit' : 'gasUnits')}`
      : `${name} ×${quantity}`
  }).join(' + ')
}
