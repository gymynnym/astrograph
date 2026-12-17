import { ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { locationsFor } from './acquisition-labels'
import type { Catalog } from './catalog'
import { graphPanelButtonClassName } from './graph-controls'
import { itemName, type Locale, strings } from './localization'
import type { PlanItem } from './plan'

export function SourcesMenu({
  catalog,
  locale,
  inspected,
}: {
  catalog: Catalog
  locale: Locale
  inspected?: PlanItem
}) {
  const label = strings(locale)('sources')
  const referencedItem =
    inspected && (inspected.method.kind === 'unknown' || locationsFor(inspected, locale).length > 0)
      ? inspected.item
      : undefined

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={label}
          title={label}
          className={graphPanelButtonClassName}
        >
          <ExternalLink aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="top"
        align="end"
        className="max-w-[calc(100vw-1.5rem)] bg-popover/50 backdrop-blur-xs"
      >
        <DropdownMenuItem asChild>
          <a
            href="https://craftgenie.io/attributions#credits-astroneer"
            target="_blank"
            rel="noreferrer"
          >
            CraftGenie
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a href="https://astroneer.wiki.gg/wiki/Resources" target="_blank" rel="noreferrer">
            Astroneer Wiki
          </a>
        </DropdownMenuItem>
        {referencedItem && (
          <DropdownMenuItem asChild>
            <a
              href={`https://astroneer.wiki.gg/wiki/${encodeURIComponent(referencedItem.name.replaceAll(' ', '_'))}`}
              target="_blank"
              rel="noreferrer"
            >
              Astroneer Wiki · {itemName(catalog, referencedItem.id, locale)}
            </a>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem asChild>
          <a href="https://reactflow.dev" target="_blank" rel="noreferrer">
            React Flow
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a href="https://github.com/gymynnym/astrograph" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
