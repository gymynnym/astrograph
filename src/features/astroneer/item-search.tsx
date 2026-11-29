import { Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Kbd, KeyboardShortcut } from '@/components/ui/kbd'
import type { Catalog } from './catalog'
import { itemKeywords, itemName, type Locale, strings } from './localization'
import { ResourceIcon } from './resource-icon'

export function ItemSearch({
  catalog,
  locale,
  onSelect,
}: {
  catalog: Catalog
  locale: Locale
  onSelect: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const searchInput = useRef<HTMLInputElement>(null)
  const t = strings(locale)
  const items = useMemo(() => {
    const collator = new Intl.Collator(locale)
    return catalog.items
      .map((item) => ({
        item,
        label: itemName(catalog, item.id, locale),
        keywords: itemKeywords(item),
      }))
      .sort((a, b) => collator.compare(a.label, b.label))
  }, [catalog, locale])

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (
        event.key.toLowerCase() !== 's' ||
        event.defaultPrevented ||
        event.isComposing ||
        event.repeat ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            event.target.closest(
              'input, textarea, select, [role="textbox"], [role="combobox"], [role="listbox"], [data-slot="dialog-content"]',
            )))
      ) {
        return
      }
      event.preventDefault()
      setOpen(true)
    }

    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label={t('search')}
          aria-keyshortcuts="S"
          title={t('search')}
          className="sm:w-full sm:max-w-80 sm:justify-start sm:justify-self-center sm:px-3"
        >
          <Search aria-hidden="true" className="sm:text-muted-foreground" />
          <span className="hidden min-w-0 flex-1 truncate text-left sm:block">{t('search')}</span>
          <Kbd aria-hidden="true" className="hidden sm:inline-flex">
            S
          </Kbd>
        </Button>
      </DialogTrigger>
      <DialogContent
        className="gap-0 overflow-hidden border-foreground/20 bg-popover/30 p-1.5 shadow-xl backdrop-blur-xs dark:border-border dark:bg-popover/35"
        overlayClassName="bg-black/10 backdrop-blur-none dark:bg-black/10"
        closeLabel={t('close')}
        onOpenAutoFocus={(event) => {
          if (searchInput.current) {
            event.preventDefault()
            searchInput.current.focus({ preventScroll: true })
          }
        }}
      >
        <div className="overflow-hidden rounded-md border border-foreground/12 bg-card/50 backdrop-blur-xs">
          <DialogHeader className="flex-row flex-wrap items-center justify-between gap-x-3 px-4 pt-4 pr-10 pb-3 text-left">
            <DialogTitle>{t('search')}</DialogTitle>
            <DialogDescription className="sr-only">{t('searchDescription')}</DialogDescription>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <KeyboardShortcut keys={['↑', '↓']} label={t('navigateResults')} />
              <KeyboardShortcut keys={['Enter']} label={t('selectResult')} />
              <KeyboardShortcut keys={['Esc']} label={t('close')} />
            </div>
          </DialogHeader>
          <Command label={t('search')} className="rounded-none bg-transparent">
            <div className="px-4 pb-3">
              <div className="rounded-md border border-foreground/20 bg-transparent shadow-xs focus-within:border-primary [&_[data-slot=command-input-wrapper]]:h-11 [&_[data-slot=command-input-wrapper]]:border-0">
                <CommandInput
                  ref={searchInput}
                  className="h-full text-base placeholder:text-foreground/65 sm:text-sm"
                  placeholder={t('searchPlaceholder')}
                />
              </div>
            </div>
            <CommandList
              label={t('search')}
              className="max-h-[min(19rem,48dvh)] border-t border-foreground/12 px-2 py-1"
            >
              <CommandEmpty>{t('noResults')}</CommandEmpty>
              <CommandGroup>
                {items.map(({ item, label, keywords }) => (
                  <CommandItem
                    key={item.id}
                    className="min-h-11 gap-3 px-3 py-1.5 data-[selected=true]:bg-primary/15 data-[selected=true]:backdrop-blur-xs"
                    value={item.id}
                    keywords={keywords}
                    onSelect={() => {
                      onSelect(item.id)
                      setOpen(false)
                    }}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-md bg-muted/70 backdrop-blur-xs">
                      <ResourceIcon id={item.id} size="sm" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{label}</span>
                      {label !== item.name && (
                        <span className="block truncate text-xs text-foreground/75" lang="en">
                          {item.name}
                        </span>
                      )}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      </DialogContent>
    </Dialog>
  )
}
