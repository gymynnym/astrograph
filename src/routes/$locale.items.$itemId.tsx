import { createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { Atlas } from '@/features/astroneer/atlas'
import { bundledCatalog, canonicalItemId } from '@/features/astroneer/catalog'
import { itemHead } from '@/features/astroneer/item-pages'
import { rememberLocale } from '@/features/astroneer/locale-preference'
import { getSupplementalCatalog } from '@/features/astroneer/supplemental-catalog'

export const Route = createFileRoute('/$locale/items/$itemId')({
  validateSearch: (search): { view?: '3d' | 'appearance' } => ({
    view: search.view === '3d' || search.view === 'appearance' ? search.view : undefined,
  }),
  beforeLoad: ({ params, search }) => {
    const id = canonicalItemId(params.itemId)
    if (id !== params.itemId)
      throw redirect({
        to: '/$locale/items/$itemId',
        params: { ...params, itemId: id },
        search,
        statusCode: 301,
      })
  },
  loader: async ({ params, context }) => {
    const { itemId } = params
    const supplement = bundledCatalog.byId.has(itemId) ? null : await getSupplementalCatalog(itemId)
    if (!supplement && !bundledCatalog.byId.has(itemId)) throw notFound()
    return { locale: context.locale, itemId, supplement }
  },
  head: ({ loaderData }) =>
    loaderData
      ? itemHead(loaderData.supplement ?? bundledCatalog, loaderData.itemId, loaderData.locale)
      : {},
  component: ItemPage,
})

function ItemPage() {
  const { itemId, locale, supplement } = Route.useLoaderData()
  const { view } = Route.useSearch()
  const navigate = Route.useNavigate()
  return (
    <Atlas
      locale={locale}
      initialCatalog={supplement ?? bundledCatalog}
      itemId={itemId}
      showTargetModel={Boolean(view)}
      onLocaleChange={(language) => {
        rememberLocale(language)
        void navigate({ params: { locale: language, itemId }, search: { view } })
      }}
      onTargetModelClose={() =>
        void navigate({ params: { locale, itemId }, search: {}, replace: true })
      }
      onTargetChange={(id) => {
        if (id !== itemId) void navigate({ params: { locale, itemId: id }, search: {} })
      }}
    />
  )
}
