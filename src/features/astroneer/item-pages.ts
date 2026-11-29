import { directSources } from './acquisition'
import { formatRecipeInputs, locationsFor, methodName } from './acquisition-labels'
import { bundledCatalog, type Catalog } from './catalog'
import { itemName, languageOrder, type Locale, strings, translate } from './localization'
import { buildPlan, type PlanItem } from './plan'

export const siteOrigin = 'https://astrograph.akuk.in'

function itemPath(locale: Locale, id: string) {
  return `/${locale}/items/${encodeURIComponent(id)}`
}

function acquisitionSummary(catalog: Catalog, entry: PlanItem, locale: Locale) {
  const { item, method, inputs } = entry
  const t = strings(locale)
  const name = itemName(catalog, item.id, locale)
  const methodLabel = methodName(catalog, item.id, method, locale)
  const materials = formatRecipeInputs(catalog, inputs, locale, new Intl.NumberFormat(locale))
  const parts: string[] = []
  if (materials && method.kind === 'recipe') {
    const yieldCount =
      method.recipe.outputs.find((output) => output.item === item.id)?.quantity ?? 1
    const result =
      yieldCount === 1 ? name : `${name} ×${new Intl.NumberFormat(locale).format(yieldCount)}`
    parts.push(
      translate(
        [
          `Make ${result} using ${methodLabel}. Materials per batch: ${materials}.`,
          `${result}の製作には${methodLabel}を使います。1回分の材料は${materials}です。`,
          `${result} 제작에 사용하는 설비는 ${methodLabel}입니다. 한 번에 필요한 재료는 ${materials}입니다.`,
          `使用${methodLabel}制作${result}。每批材料为${materials}。`,
        ],
        locale,
      ),
    )
  } else {
    parts.push(`${name} · ${methodLabel}`)
  }
  const locations = locationsFor(entry, locale)
  if (locations.length)
    parts.push(
      `${t('locations')} · ${locations.map((location) => [location.name, location.detail].filter(Boolean).join(' ')).join(', ')}`,
    )
  const detail = method.kind === 'direct' && directSources[item.id]?.details
  if (detail) parts.push(translate(detail, locale))
  if (method.kind === 'recipe' && method.recipe.note) parts.push(t(method.recipe.note))
  return parts.join(' ')
}

function pageHead(locale: Locale, title: string, description: string, id: string) {
  const canonical = siteOrigin + itemPath(locale, id)
  return {
    meta: [
      { title: `${title} | Astrograph` },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:type', content: 'website' },
    ],
    links: [
      { rel: 'canonical', href: canonical },
      ...languageOrder.map((lang) => ({
        rel: 'alternate',
        hrefLang: lang,
        href: siteOrigin + itemPath(lang, id),
      })),
    ],
  }
}

export function itemHead(catalog: Catalog, id: string, locale: Locale) {
  const entry = buildPlan(catalog, id, new Map()).get(id)
  if (!entry) throw new Error('Missing acquisition plan for ' + id)
  const name = itemName(catalog, id, locale)
  const title = translate(
    [
      `Astroneer: How to get ${name}`,
      `アストロニーア ${name}の入手方法`,
      `아스트로니어 ${name} 획득 방법`,
      `异星探险家 ${name}获取方法`,
    ],
    locale,
  )
  return pageHead(locale, title, acquisitionSummary(catalog, entry, locale), id)
}

export function sitemap() {
  const paths = languageOrder.flatMap((locale) =>
    bundledCatalog.items.map((item) => itemPath(locale, item.id)),
  )
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths.map((path) => `<url><loc>${siteOrigin}${path}</loc></url>`).join('\n') +
    '</urlset>'
  )
}
