import { createFileRoute } from '@tanstack/react-router'
import { sitemap } from '@/features/astroneer/item-pages'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () =>
        new Response(sitemap(), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }),
    },
  },
})
