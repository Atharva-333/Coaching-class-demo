import { useEffect, useState } from 'react'

const STORAGE_KEY = 'ajeya-theme'
const AUTO = 'auto'

// Dark between 7 PM and 6 AM, light otherwise.
export function getAutoTheme() {
  const h = new Date().getHours()
  return h >= 19 || h < 6 ? 'dark' : 'light'
}

function getInitialPref() {
  try {
    return localStorage.getItem(STORAGE_KEY) || AUTO
  } catch {
    return AUTO
  }
}

export function useTheme() {
  const [pref, setPref] = useState(getInitialPref)
  const [theme, setTheme] = useState(() =>
    pref === AUTO ? getAutoTheme() : pref,
  )

  useEffect(() => {
    const apply = () => {
      const next = pref === AUTO ? getAutoTheme() : pref
      setTheme(next)
      document.documentElement.classList.toggle('dark', next === 'dark')
    }
    apply()
    // In auto mode, re-check the clock every minute so the theme
    // flips at sunrise/sunset boundaries without a reload.
    if (pref === AUTO) {
      const id = setInterval(apply, 60_000)
      return () => clearInterval(id)
    }
  }, [pref])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setPref(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }

  return { theme, toggle }
}
