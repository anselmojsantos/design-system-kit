import { GlobalStyles } from '@theme/GlobalStyles';
import { ThemeProvider, useTheme } from '@theme/ThemeProvider';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button onClick={toggleTheme}

      // aria-label descreve a AÇÃO, não o estado atual.
      // "Ativar tema escuro" é mais claro para leitores de tela
      // do que "Alternar tema"

      aria-label={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}
      style={{
        padding: '8px 16px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--color-border-default)',
        background: 'var(--color-background-surface)',
        color: 'var(--color-text-primary)',
        cursor: 'pointer',
        fontSize: 'var(--font-size-sm)',
      }}
    >
      {theme === 'light' ? '🌙 Tema escuro' : '☀️ Tema claro'}
    </button>
  )
}

function AppContent() {
  return (
    <div
      style={{
        minHeight: '100vh',
        padding: 'var(--space-8)',
        background: 'var(--color-background-page)',
      }}
    >
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 'var(--space-12)',
        }}
      >
        <h1
          style={{
            fontSize: 'var(--font-size-2xl)',
            fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-primary)',
          }}
        >
          Design System Kit
        </h1>
        <ThemeToggle />
      </header>

      <main>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Tokens e tema funcionando. Próximo passo: átomos.
        </p>
      </main>
    </div>
  )
}

export function App() {
  return (
    <ThemeProvider>
      <GlobalStyles />
      <AppContent />
    </ThemeProvider>
  )
}