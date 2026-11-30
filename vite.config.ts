import { rm } from 'node:fs/promises'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { bundledCatalog, itemAliases } from './src/features/astroneer/catalog'
import { itemPath, siteOrigin } from './src/features/astroneer/item-pages'
import { languageOrder } from './src/features/astroneer/localization'

const prerenderDirectory = fileURLToPath(new URL('./.tanstack/prerender', import.meta.url))

export default defineConfig({
  environments: {
    ssr: { build: { outDir: prerenderDirectory } },
  },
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
    {
      name: 'clean-prerender-bundle',
      enforce: 'post',
      buildApp: {
        order: 'post',
        handler: () => rm(prerenderDirectory, { recursive: true, force: true }),
      },
    },
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
