import { useSyncExternalStore } from 'react'
import { readPreference, savePreference } from '@/lib/preferences'
import { isLocale, type Locale } from './localization'

const localeChange = 'astrograph:locale'

export function rememberLocale(locale: Locale) {
  savePreference('language', locale)
  window.dispatchEvent(new Event(localeChange))
}

function browserLocale(): Locale {
  const saved = readPreference('language')
  if (saved && isLocale(saved)) return saved
  for (const tag of navigator.languages) {
    const base = tag.toLowerCase().split('-')[0]
    if (base === 'zh') return 'zh-CN'
    if (isLocale(base)) return base
  }
  return 'en'
}

function subscribe(notify: () => void) {
  window.addEventListener(localeChange, notify)
  window.addEventListener('storage', notify)
  return () => {
    window.removeEventListener(localeChange, notify)
    window.removeEventListener('storage', notify)
  }
}

export function usePreferredLocale() {
  return useSyncExternalStore(subscribe, browserLocale, () => 'en' as const)
}
