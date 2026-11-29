import { createIsomorphicFn } from '@tanstack/react-start'
import type { Catalog } from './catalog'
import { getLiveCatalog, loadCatalog } from './live-catalog'

let snapshot: { catalog: Catalog; expires: number } | undefined

const currentCatalog = createIsomorphicFn()
  .client(getLiveCatalog)
  .server(async () => {
    if (snapshot && snapshot.expires > Date.now()) return snapshot.catalog
    const catalog = await loadCatalog()
    snapshot = { catalog, expires: Date.now() + 300_000 }
    return catalog
  })

export async function getSupplementalCatalog(id: string) {
  if (!/^[a-z0-9-]{1,100}$/.test(id)) return null
  const catalog = await currentCatalog().catch(() => null)
  return catalog?.byId.has(id) ? catalog : null
}
