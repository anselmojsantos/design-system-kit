import { colorPrimitive as p} from '../primitives/colors';

// Camada 2: tokens com intenção.
// O nome descreve O QUE a cor representa, não qual cor é.
// "color.text.action" faz sentido. "blue700" não faz.

export const colorSemantic = {
    text: {
        primary:     p.neutral[900],
        secondary:   p.neutral[600],
        tertiary:    p.neutral[500],
        disabled:    p.neutral[400],
        inverse:     p.neutral[0],
        action:      p.blue[700],
        actionHover: p.blue[800],
        danger:      p.red[800],
        success:     p.green[800],
        warning:     p.amber[800],
        info:        p.blue[800],
  },
  background: {
        page:        p.neutral[50],
        surface:     p.neutral[0],
        subtle:      p.neutral[100],
        action:      p.blue[600],
        actionHover: p.blue[700],
        danger:      p.red[50],
        success:     p.green[50],
        warning:     p.amber[50],
        info:        p.blue[50],
  },
  border: {
        default:  p.neutral[200],
        strong:   p.neutral[400],
        action:   p.blue[400],
        danger:   p.red[400],
        success:  p.green[400],
        warning:  p.amber[400],
  },
  focus: {
        ring:    p.blue[400],
        offset:  p.neutral[0],
  },
} as const;

export type ColorSemantic = typeof colorSemantic;
export type TextColorKey   = keyof ColorSemantic['text'];
export type BackgroundKey  = keyof ColorSemantic['background'];
export type BorderColorKey = keyof ColorSemantic['border']
export type FocusColorKey  = keyof ColorSemantic['focus']
