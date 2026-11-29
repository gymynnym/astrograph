import { createFileRoute, redirect } from '@tanstack/react-router'
import { createIsomorphicFn } from '@tanstack/react-start'
import { getCookie, getRequestHeader } from '@tanstack/react-start/server'
import { canonicalItemId } from '@/features/astroneer/catalog'
import { localeCookie, preferredLocale } from '@/features/astroneer/locale-preference'
import { readPreference } from '@/lib/preferences'

const entryLocale = createIsomorphicFn()
  .server(() => preferredLocale(getCookie(localeCookie), getRequestHeader('accept-language') ?? ''))
  .client(() =>
    preferredLocale(readPreference('language') ?? undefined, navigator.languages.join(',')),
  )

export const Route = createFileRoute('/')({
  beforeLoad: ({ location }) => {
    const query = new URLSearchParams(location.searchStr)
    const view = query.get('view')
    throw redirect({
      to: '/$locale/items/$itemId',
      params: { locale: entryLocale(), itemId: canonicalItemId(query.get('item') || 'steel') },
      search: { view: view === '3d' || view === 'appearance' ? view : undefined },
      statusCode: 302,
      headers: { 'Cache-Control': 'private, no-store', Vary: 'Accept-Language, Cookie' },
    })
  },
})
