import { Box, FolderOpen } from 'lucide-react'
import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { type Locale, strings } from './localization'
import { ResourceIcon } from './resource-icon'
import { ModelViewport } from './resource-model-viewport'
import { bundledModelPreview, bundledModelUrl, resourceAppearance } from './resource-models'

export function ResourceModelDialog({
  id,
  name,
  locale,
  open,
  onOpenChange,
  restoreFocus,
}: {
  id: string
  name: string
  locale: Locale
  open: boolean
  onOpenChange: (open: boolean) => void
  restoreFocus: () => void
}) {
  const t = strings(locale)
  const picker = useRef<HTMLInputElement>(null)
  const [localModels, setLocalModels] = useState<
    ReadonlyMap<string, { file: File; version: number }>
  >(() => new Map())
  const localModel = localModels.get(id)
  const source = localModel?.file ?? bundledModelUrl(id)
  const preview = !localModel ? bundledModelPreview(id) : undefined
  const appearance = !source ? resourceAppearance(id) : undefined

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        closeLabel={t('close')}
        className="max-h-[calc(100dvh-2rem)] gap-3 overflow-y-auto p-4 sm:max-w-xl sm:p-5"
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          restoreFocus()
        }}
        onDoubleClick={(event) => event.stopPropagation()}
      >
        <DialogHeader className="gap-1 pl-0.5 pr-7 text-left">
          <DialogTitle className="flex items-center gap-2 leading-tight">
            <ResourceIcon id={id} size="sm" />
            {name}
          </DialogTitle>
          {source ? (
            <DialogDescription className="sr-only">{t('modelView')}</DialogDescription>
          ) : (
            <DialogDescription className="pl-0.5">
              {t(appearance ? 'resourceGameImage' : 'modelEmpty')}
            </DialogDescription>
          )}
        </DialogHeader>
        {source ? (
          <ModelViewport
            key={`${id}:${localModel?.version}`}
            source={source}
            preview={preview}
            name={name}
            locale={locale}
          />
        ) : appearance ? (
          <div className="grid h-[min(55dvh,22rem)] place-items-center overflow-hidden rounded-md border bg-muted">
            <img src={appearance} alt={name} className="size-full object-contain" />
          </div>
        ) : (
          <div className="flex h-[min(55dvh,22rem)] flex-col items-center justify-center gap-2 rounded-md border bg-muted p-3 text-center text-sm text-muted-foreground">
            <Box aria-hidden="true" className="size-8" strokeWidth={1.25} />
            {t('modelMissing')}
          </div>
        )}
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <input
            ref={picker}
            type="file"
            accept=".stl,model/stl"
            aria-label={t('openModelFile')}
            className="hidden"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              if (file) {
                setLocalModels((previous) =>
                  new Map(previous).set(id, {
                    file,
                    version: (previous.get(id)?.version ?? 0) + 1,
                  }),
                )
              }
              event.currentTarget.value = ''
            }}
          />
          <Button type="button" size="sm" variant="outline" onClick={() => picker.current?.click()}>
            <FolderOpen aria-hidden="true" />
            {t('openModelFile')}
          </Button>
          {localModel && (
            <span
              className="min-w-0 truncate text-xs text-muted-foreground"
              title={localModel.file.name}
            >
              {localModel.file.name}
            </span>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
