import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { directSources } from './acquisition'
import { methodName, formatRecipeInputs } from './acquisition-labels'
import type { Catalog } from './catalog'
import { itemName, type Locale, strings, translate } from './localization'
import { methodsFor, type PlanItem } from './plan'
import { ResourceIcon } from './resource-icon'

export function AcquisitionDetails({
  catalog,
  locale,
  node,
  onChangeMethod,
}: {
  catalog: Catalog
  locale: Locale
  node: PlanItem
  onChangeMethod: (id: string) => void
}) {
  const t = strings(locale)
  const { item, method, inputs } = node
  const name = itemName(catalog, item.id, locale)
  const options = methodsFor(catalog, item).map((option) => ({
    value: option.id,
    label: methodName(catalog, item.id, option, locale),
  }))
  const directDetail = method.kind === 'direct' ? directSources[item.id]?.details : undefined
  const recipeNote = method.kind === 'recipe' ? method.recipe.note : undefined
  const quantity =
    method.kind === 'recipe'
      ? method.recipe.outputs.find((entry) => entry.item === item.id)?.quantity
      : undefined
  const format = new Intl.NumberFormat(locale)

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <div className="flex items-center gap-2">
        <ResourceIcon id={item.id} />
        <strong className="font-medium">{name}</strong>
      </div>
      {options.length > 1 ? (
        <Select
          items={options}
          value={method.id}
          onValueChange={(value) => {
            if (value !== null && value !== method.id) onChangeMethod(value)
          }}
        >
          <SelectTrigger size="sm" aria-label={t('method')}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start" alignItemWithTrigger={false} className="w-max">
            <SelectGroup>
              {options.map(({ label, value }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      ) : (
        <span className="text-muted-foreground">
          {methodName(catalog, item.id, method, locale)}
        </span>
      )}
      <div className="flex flex-wrap items-center gap-x-3 text-muted-foreground" aria-live="polite">
        {inputs.size > 0 && (
          <p className="flex flex-wrap gap-x-2">
            <span className="font-medium text-foreground">{t('materials')}</span>
            <span>{formatRecipeInputs(catalog, inputs, locale, format)}</span>
          </p>
        )}
        {quantity !== undefined && quantity !== 1 && (
          <span>
            {t('yields')} ×{format.format(quantity)}
          </span>
        )}
        {directDetail && <span>{translate(directDetail, locale)}</span>}
        {recipeNote && <span>{t(recipeNote)}</span>}
      </div>
    </div>
  )
}
