import { createFileRoute } from '@tanstack/react-router'
import { Atlas } from '@/features/astroneer/atlas'

export const Route = createFileRoute('/')({
  validateSearch: (search): { item?: string; view?: '3d' | 'appearance' } => ({
    item: typeof search.item === 'string' ? search.item : undefined,
    view: search.view === '3d' || search.view === 'appearance' ? search.view : undefined,
  }),
  component: AtlasRoute,
})

function AtlasRoute() {
  const { item, view } = Route.useSearch()
  const navigate = Route.useNavigate()
  return (
    <Atlas
      itemId={item}
      showTargetModel={Boolean(view)}
      onTargetModelClose={() => {
        void navigate({ search: (previous) => ({ ...previous, view: undefined }), replace: true })
      }}
      onTargetChange={(id) => {
        if (id !== item) {
          void navigate({ search: (previous) => ({ ...previous, item: id, view: undefined }) })
        }
      }}
    />
  )
}
