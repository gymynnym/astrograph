const bundledModels = import.meta.glob<string>('./data/models/*.stl', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
})

export function bundledModelUrl(id: string): string | undefined {
  return bundledModels[`./data/models/${id}.stl`]
}

const bundledPreviews = import.meta.glob<string>('./data/models/*.webp', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
})

export function bundledModelPreview(id: string): string | undefined {
  return bundledPreviews[`./data/models/${id}.webp`]
}

const resourceImages = import.meta.glob<string>('./data/resource-appearances/*.webp', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
})

export function resourceAppearance(id: string): string | undefined {
  return resourceImages[`./data/resource-appearances/${id}.webp`]
}
