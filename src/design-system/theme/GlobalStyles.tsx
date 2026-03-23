import { colorSemantic, typography, spacing, borderRadius } from '@tokens'

// Essa função percorre os tokens e gera as CSS custom properties.
// Ex: colorSemantic.text.primary → --color-text-primary: #212529

function buildVars(
  obj: Record<string, unknown>,
  prefix = ''
): string {
  return Object.entries(obj)
    .map(([key, value]) => {
      const varName = prefix ? `${prefix}-${key}` : key
      if (typeof value === 'object' && value !== null) {
        return buildVars(value as Record<string, unknown>, varName)
      }
      return `  --${varName}: ${String(value)};`
    })
    .join('\n')
}

const lightVars = buildVars({
  'color-text':       colorSemantic.text,
  'color-background': colorSemantic.background,
  'color-border':     colorSemantic.border,
  'color-focus':      colorSemantic.focus,
  'font':             typography.fontFamily,
  'font-size':        typography.fontSize,
  'font-weight':      typography.fontWeight,
  'line-height':      typography.lineHeight,
  'space':            spacing,
  'radius':           borderRadius,
})

// Tema escuro: redefine apenas os tokens que mudam.
// Os outros (tipografia, espaçamento, radius) permanecem os mesmos.
const darkOverrides = `
  --color-text-primary:        #f1f3f5;
  --color-text-secondary:      #adb5bd;
  --color-text-tertiary:       #868e96;
  --color-text-disabled:       #495057;
  --color-text-inverse:        #212529;
  --color-background-page:     #0d0f12;
  --color-background-surface:  #1a1d21;
  --color-background-subtle:   #25282d;
  --color-border-default:      #343a40;
  --color-border-strong:       #495057;
`

export function GlobalStyles() {
  const css = `
    :root {
${lightVars}
    }

    [data-theme="dark"] {
${darkOverrides}
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    body {
      font-family: var(--font-sans);
      font-size:   var(--font-size-md);
      color:       var(--color-text-primary);
      background:  var(--color-background-page);
      line-height: 1.5;
      -webkit-font-smoothing:  antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    /* Remove estilo padrão de listas quando usadas para navegação */
    ul, ol { list-style: none; padding: 0; margin: 0; }

    /* Imagens responsivas por padrão */
    img, video { max-width: 100%; display: block; }

    /* Remove margin padrão do body */
    body, h1, h2, h3, h4, h5, h6, p { margin: 0; }

    /* Foco visível — WCAG 2.4.7 (nível AA)
       Nunca remova o outline sem substituir por algo equivalente.
       Usuários de teclado dependem disso para saber onde estão. */
    :focus-visible {
      outline: 3px solid var(--color-focus-ring);
      outline-offset: 2px;
    }

    /* Respeita preferência do sistema por movimento reduzido
       WCAG 2.3.3 — Animation from Interactions (nível AAA) */
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
      }
    }
  `

  return <style dangerouslySetInnerHTML={{ __html: css }} />
}