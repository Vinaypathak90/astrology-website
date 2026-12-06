import { createContext, useContext } from 'react'

export const ThemeContext = createContext({
  theme: 'bright',
  toggleTheme: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}
