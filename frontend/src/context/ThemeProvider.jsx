import { useEffect, useState } from 'react'
import { ThemeContext } from './themeStore'

const STORAGE_KEY = 'divya-drishti-theme'

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'cosmic' ? 'cosmic' : 'bright'
    } catch {
      return 'bright'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'bright' ? 'cosmic' : 'bright'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
