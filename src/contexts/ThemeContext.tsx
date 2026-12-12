import { createContext, useContext, useReducer, useEffect } from 'react'
import storageService, { STORAGE_KEYS } from '../services/storage'

export type Theme = 'light' | 'dark'

interface ThemeState { theme: Theme }

type ThemeAction =
  | { type: 'TOGGLE_THEME' }
  | { type: 'SET_THEME'; payload: Theme }

function themeReducer(state: ThemeState, action: ThemeAction): ThemeState {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { theme: state.theme === 'light' ? 'dark' : 'light' }
    case 'SET_THEME':
      return { theme: action.payload }
    default:
      return state
  }
}

function getInitialTheme(): Theme {
  const stored = storageService.get<Theme>(STORAGE_KEYS.THEME)
  if (stored === 'light' || stored === 'dark') return stored
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
  return 'light'
}

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
  setTheme: (t: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(themeReducer, undefined, () => ({
    theme: getInitialTheme(),
  }))

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme)
    storageService.set(STORAGE_KEYS.THEME, state.theme)
  }, [state.theme])

  const value: ThemeContextValue = {
    theme: state.theme,
    toggleTheme: () => dispatch({ type: 'TOGGLE_THEME' }),
    setTheme: (t) => dispatch({ type: 'SET_THEME', payload: t }),
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
