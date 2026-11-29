import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { initialLocale, strings } from '@/features/astroneer/localization'

export const Route = createRootRoute({
  component: Outlet,
  notFoundComponent: NotFound,
})

function NotFound() {
  const t = strings(initialLocale())
  return (
    <main className="space-y-4 p-4">
      <h1 className="text-xl font-semibold">{t('notFound')}</h1>
      <Button asChild variant="outline">
        <Link to="/">{t('home')}</Link>
      </Button>
    </main>
  )
}
