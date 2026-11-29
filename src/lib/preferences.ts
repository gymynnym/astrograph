type Preference = 'language' | 'theme'

export function readPreference(preference: Preference) {
  try {
    return localStorage.getItem(`astrograph.${preference}`)
  } catch {
    return null
  }
}

export function savePreference(preference: Preference, value: string) {
  try {
    localStorage.setItem(`astrograph.${preference}`, value)
  } catch {
    return
  }
}

export function migrateLegacyPreferences() {
  try {
    for (const preference of ['language', 'theme']) {
      const previousKey = `astropedxia.${preference}`
      const previous = localStorage.getItem(previousKey)
      if (previous === null) continue
      const key = `astrograph.${preference}`
      if (localStorage.getItem(key) === null) localStorage.setItem(key, previous)
      localStorage.removeItem(previousKey)
    }
  } catch {
    return
  }
}
