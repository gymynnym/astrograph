import { createFileRoute, notFound } from '@tanstack/react-router'
import { Atlas } from '@/features/astroneer/atlas'
import { bundledCatalog, canonicalItemId } from '@/features/astroneer/catalog'
import { itemHead } from '@/features/astroneer/item-pages'
import { rememberLocale } from '@/features/astroneer/locale-preference'

export const Route = createFileRoute('/$locale/items/$itemId')({
  loader: ({ params, context }) => {
    const itemId = canonicalItemId(params.itemId)
    if (!bundledCatalog.byId.has(itemId)) throw notFound()
    return { locale: context.locale, itemId }
  },
  head: ({ loaderData }) =>
    loaderData ? itemHead(bundledCatalog, loaderData.itemId, loaderData.locale) : {},
  component: ItemPage,
})

function ItemPage() {
  const { itemId, locale } = Route.useLoaderData()
  const navigate = Route.useNavigate()
  return (
    <Atlas
      locale={locale}
      itemId={itemId}
      onLocaleChange={(language) => {
        rememberLocale(language)
        void navigate({ params: { locale: language, itemId } })
      }}
      onTargetChange={(id) => {
        if (id === itemId) return
        if (bundledCatalog.byId.has(id)) {
          void navigate({ params: { locale, itemId: id } })
        } else {
          rememberLocale(locale)
          void navigate({ to: '/', search: { item: id } })
        }
      }}
    />
  )
}
