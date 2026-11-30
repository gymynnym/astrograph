import { HeadContent, Link, Scripts, createRootRoute, useRouterState } from '@tanstack/react-router'
import { useEffect, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { usePreferredLocale } from '@/features/astroneer/locale-preference'
import { isLocale, strings } from '@/features/astroneer/localization'
import { initializeTheme } from '@/features/astroneer/theme-toggle'
import { migrateLegacyPreferences } from '@/lib/preferences'
import appCss from '@/index.css?url'
import graphCss from '@xyflow/react/dist/style.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Astrograph' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.ico' },
      { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml', sizes: 'any' },
      { rel: 'stylesheet', href: graphCss },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  shellComponent: Document,
  notFoundComponent: NotFound,
})

function usePageLocale() {
  const segment = useRouterState({ select: (state) => state.location.pathname.split('/')[1] ?? '' })
  const preferredLocale = usePreferredLocale()
  return isLocale(segment) ? segment : preferredLocale
}

function Document({ children }: { children: ReactNode }) {
  const locale = usePageLocale()
  useEffect(() => {
    migrateLegacyPreferences()
    initializeTheme()
  }, [])
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  const locale = usePageLocale()
  const t = strings(locale)
  return (
    <main className="space-y-4 p-4">
      <h1 className="text-xl font-semibold">{t('notFound')}</h1>
      <Button asChild variant="outline">
        <Link to="/">{t('home')}</Link>
      </Button>
    </main>
  )
}
