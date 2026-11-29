import { cn } from 'cn'
import { Box, type LucideIcon } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import urls from './data/icons.json'

const iconUrls: Record<string, string | undefined> = urls
const sizes = { xs: 'size-3', sm: 'size-6', md: 'size-8' }

export function ResourceIcon({
  id,
  size = 'md',
  fallback: Fallback = Box,
}: {
  id?: string
  size?: keyof typeof sizes
  fallback?: LucideIcon
}) {
  const url = id ? iconUrls[id] : undefined
  const fallback = (
    <Fallback aria-hidden="true" className="size-4 max-h-full max-w-full text-muted-foreground" />
  )
  return (
    <span className={cn('grid shrink-0 place-items-center', sizes[size])}>
      {url ? <WikiIcon key={url} url={url} fallback={fallback} /> : fallback}
    </span>
  )
}

function WikiIcon({ url, fallback }: { url: string; fallback: ReactNode }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    fallback
  ) : (
    <img
      src={url}
      alt=""
      className="size-full object-contain"
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  )
}
