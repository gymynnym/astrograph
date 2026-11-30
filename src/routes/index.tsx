import { createFileRoute, useHydrated } from '@tanstack/react-router'
import { Atlas } from '@/features/astroneer/atlas'
import { canonicalItemId } from '@/features/astroneer/catalog'
import { siteOrigin } from '@/features/astroneer/item-pages'
import { rememberLocale, usePreferredLocale } from '@/features/astroneer/locale-preference'

export const Route = createFileRoute('/')({
  validateSearch: (search): { item?: string } => ({
    item: typeof search.item === 'string' ? search.item : undefined,
  }),
  head: () => ({
    meta: [
      { title: 'Astrograph | Astroneer resource explorer' },
      { property: 'og:title', content: 'Astrograph | Astroneer resource explorer' },
      { property: 'og:url', content: siteOrigin + '/' },
      { property: 'og:type', content: 'website' },
      {
        name: 'description',
        content: 'Explore Astroneer crafting recipes, materials and resource locations.',
      },
    ],
    links: [{ rel: 'canonical', href: siteOrigin + '/' }],
  }),
  component: Home,
})

function Home() {
  const { item } = Route.useSearch()
  const navigate = Route.useNavigate()
  const hydrated = useHydrated()
  const locale = usePreferredLocale()
  return (
    <Atlas
      locale={locale}
      itemId={canonicalItemId((hydrated && item) || 'steel')}
      onLocaleChange={rememberLocale}
      onTargetChange={(id) => void navigate({ search: { item: id } })}
    />
  )
}
