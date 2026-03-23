// Camada 1: paleta bruta.
// Esses valores NUNCA são usados diretamente nos componentes.
// Componentes só enxergam os tokens semânticos (camada 2).
export const colorPrimitive = {
  blue: {
    50:  '#e7f5ff',
    100: '#d0ebff',
    200: '#a5d8ff',
    300: '#74c0fc',
    400: '#4dabf7',
    500: '#339af0',
    600: '#228be6',
    700: '#1c7ed6',
    800: '#1971c2',
    900: '#1864ab',
  },
  neutral: {
    0:   '#ffffff',
    50:  '#f8f9fa',
    100: '#f1f3f5',
    200: '#e9ecef',
    300: '#dee2e6',
    400: '#ced4da',
    500: '#adb5bd',
    600: '#868e96',
    700: '#495057',
    800: '#343a40',
    900: '#212529',
  },
  red: {
    50:  '#fff5f5',
    100: '#ffe3e3',
    200: '#ffc9c9',
    400: '#ff6b6b',
    600: '#e03131',
    800: '#c92a2a',
    900: '#a61e1e',
  },
  green: {
    50:  '#ebfbee',
    100: '#d3f9d8',
    200: '#b2f2bb',
    400: '#51cf66',
    600: '#2f9e44',
    800: '#2b8a3e',
  },
  amber: {
    50:  '#fff9db',
    100: '#fff3bf',
    200: '#ffec99',
    400: '#fcc419',
    600: '#f59f00',
    800: '#e67700',
  },
} as const

export type ColorPrimitive = typeof colorPrimitive
export type ColorFamily    = keyof ColorPrimitive