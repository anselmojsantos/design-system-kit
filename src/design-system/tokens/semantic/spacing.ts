// Escala de 4px — padrão da indústria.
// Todo valor é múltiplo de 4px para garantir consistência visual.
//
// ACESSIBILIDADE — spacing['11'] = 44px
// WCAG 2.5.8 define 44x44px como mínimo de área de toque.
// Qualquer botão ou elemento interativo DEVE usar pelo menos spacing['11']
// de altura em mobile. Ter isso no token garante que ninguém erra por acidente.
export const spacing = {
  px:   '1px',
  '0':  '0px',
  '1':  '0.25rem',   // 4px
  '2':  '0.5rem',    // 8px
  '3':  '0.75rem',   // 12px
  '4':  '1rem',      // 16px
  '5':  '1.25rem',   // 20px
  '6':  '1.5rem',    // 24px
  '8':  '2rem',      // 32px
  '10': '2.5rem',    // 40px
  '11': '2.75rem',   // 44px ← mínimo touch target WCAG 2.5.8
  '12': '3rem',      // 48px
  '16': '4rem',      // 64px
  '20': '5rem',      // 80px
  '24': '6rem',      // 96px
} as const

export const borderRadius = {
  none: '0px',
  sm:   '4px',
  md:   '8px',
  lg:   '12px',
  xl:   '16px',
  full: '9999px',
} as const

export type Spacing         = typeof spacing
export type SpacingKey      = keyof Spacing
export type BorderRadius    = typeof borderRadius
export type BorderRadiusKey = keyof BorderRadius