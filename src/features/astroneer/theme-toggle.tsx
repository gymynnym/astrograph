import { Moon, Sun } from 'lucide-react'
import { useLayoutEffect, useState, useSyncExternalStore } from 'react'
import { Button } from '@/components/ui/button'
import { readPreference, savePreference } from '@/lib/preferences'
import { type Locale, strings } from './localization'

type Theme = 'light' | 'dark'

const systemQuery = '(prefers-color-scheme: dark)'

function readThemePreference(): Theme | undefined {
  const saved = readPreference('theme')
  if (saved === 'light' || saved === 'dark') return saved
}

function systemTheme(): Theme {
  return window.matchMedia(systemQuery).matches ? 'dark' : 'light'
}

function subscribeToSystemTheme(onChange: () => void) {
  const media = window.matchMedia(systemQuery)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

export function initializeTheme() {
  document.documentElement.dataset.theme = readThemePreference() ?? systemTheme()
}

export function ThemeToggle({ locale }: { locale: Locale }) {
  const [preference, setPreference] = useState(readThemePreference)
  const system = useSyncExternalStore(subscribeToSystemTheme, systemTheme)
  const theme = preference ?? system
  const label = strings(locale)('darkMode')
  const dark = theme === 'dark'

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const next = dark ? 'light' : 'dark'
    setPreference(next)
    savePreference('theme', next)
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={label}
      aria-pressed={dark}
      title={label}
      className="group"
      onClick={toggleTheme}
    >
      <span aria-hidden="true" className="relative size-4">
        <Sun className="absolute inset-0 -rotate-135 scale-60 opacity-0 group-aria-pressed:rotate-0 group-aria-pressed:scale-100 group-aria-pressed:opacity-100 motion-safe:transition-header-toggle" />
        <Moon className="absolute inset-0 group-aria-pressed:rotate-135 group-aria-pressed:scale-60 group-aria-pressed:opacity-0 motion-safe:transition-header-toggle" />
      </span>
    </Button>
  )
}
