import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

type Theme = 'light' | 'dark'

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

interface ThemeProviderProps {
  children: ReactNode
  defaultTheme?: Theme
}

export function ThemeProvider({
  children,
  defaultTheme = 'light',
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => {
    // 1. Verifica preferência salva pelo usuário

    const saved = localStorage.getItem('ds-theme') as Theme | null
    if (saved === 'light' || saved === 'dark') return saved

    // 2. Respeita preferência do sistema operacional
    // WCAG 1.4.3 — usuários que configuram tema escuro no SO
    // esperam que sites respeitem essa preferência

    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }

    return defaultTheme
  })

  useEffect(() => {
    // Aplica o data-theme no <html> — o GlobalStyles escuta isso

    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('ds-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Hook para consumir o tema em qualquer componente

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de <ThemeProvider>')
  }
  return context
}