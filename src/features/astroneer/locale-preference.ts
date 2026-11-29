import { savePreference } from '@/lib/preferences'
import { isLocale, type Locale } from './localization'

export const localeCookie = 'astrograph_locale'

export function rememberLocale(locale: Locale) {
  savePreference('language', locale)
  document.cookie = `${localeCookie}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`
}

export function preferredLocale(cookie: string | undefined, acceptLanguage: string): Locale {
  if (cookie && isLocale(cookie)) return cookie
  const preferences = acceptLanguage
    .split(',')
    .map((range) => {
      const [tag, quality = 'q=1'] = range.trim().split(/\s*;\s*/)
      return { language: tag.toLowerCase().split('-')[0], weight: Number(quality.slice(2)) }
    })
    .filter(({ weight }) => weight > 0 && weight <= 1)
    .sort((a, b) => b.weight - a.weight)
  for (const { language } of preferences) {
    if (language === 'zh') return 'zh-CN'
    if (isLocale(language)) return language
  }
  return 'en'
}
