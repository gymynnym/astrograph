import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { bundledCatalog, itemAliases } from './src/features/astroneer/catalog'
import { itemPath, siteOrigin } from './src/features/astroneer/item-pages'
import { languageOrder } from './src/features/astroneer/localization'

export default defineConfig({
  plugins: [
    tanstackStart({
      pages: [
        { path: '/' },
        ...languageOrder.flatMap((locale) => [
          ...bundledCatalog.items.map(({ id }) => ({ path: itemPath(locale, id) })),
          ...Array.from(itemAliases.keys(), (id) => ({
            path: itemPath(locale, id),
            sitemap: { exclude: true },
          })),
        ]),
      ],
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        autoSubfolderIndex: false,
        crawlLinks: false,
        failOnError: true,
      },
      sitemap: { host: siteOrigin },
    }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
