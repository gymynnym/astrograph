import { cn } from 'cn'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import englishFlag from './flags/en.svg'
import japaneseFlag from './flags/ja.svg'
import koreanFlag from './flags/ko.svg'
import chineseFlag from './flags/zh-CN.svg'
import { type Locale, languageOrder, languages, strings } from './localization'

const flags = { en: englishFlag, ja: japaneseFlag, ko: koreanFlag, 'zh-CN': chineseFlag }

export function LanguageMenu({
  locale,
  onChange,
}: {
  locale: Locale
  onChange: (locale: Locale) => void
}) {
  const label = `${strings(locale)('language')} · ${languages[locale]}`
  const selectedIndex = languageOrder.indexOf(locale)

  return (
    <Select<Locale>
      items={languages}
      value={locale}
      onValueChange={(value) => {
        if (value) onChange(value)
      }}
    >
      <SelectTrigger aria-label={label} title={label}>
        <SelectValue>
          <span aria-hidden="true" className="relative block size-6 shrink-0 overflow-hidden">
            {languageOrder.map((id, index) => (
              <img
                key={id}
                src={flags[id]}
                alt=""
                className={cn(
                  'absolute inset-0 size-6 motion-safe:transition-header-icon',
                  id !== locale && 'opacity-0 blur-xs',
                  index < selectedIndex && '-translate-y-full',
                  index > selectedIndex && 'translate-y-full',
                )}
              />
            ))}
          </span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false}>
        <SelectGroup>
          {languageOrder.map((id) => (
            <SelectItem key={id} value={id} lang={id}>
              <img src={flags[id]} alt="" className="size-5 shrink-0" />
              <span className="self-center">{languages[id]}</span>
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
