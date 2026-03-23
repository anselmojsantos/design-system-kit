# Design System Kit

Sistema de design construído do zero com React, TypeScript e CSS Modules — sem dependência de bibliotecas de estilo externas. Desenvolvido como parte de um plano de estudos focado em arquitetura de software, acessibilidade e boas práticas para o mercado.

## Stack

- **React 18** com hooks e padrões modernos de componentes
- **TypeScript** em strict mode — sem `any`, sem atalhos
- **Vite** como bundler e dev server
- **CSS Modules** para escopo de estilos por componente
- **ESLint** + **jsx-a11y** para qualidade de código e acessibilidade em tempo de lint
- **Prettier** para formatação consistente
- **Conventional Commits** para histórico legível

## Princípios

**Atomic Design** — componentes organizados em átomos, moléculas, organismos e templates. Cada camada só conhece a camada abaixo dela.

**Design Tokens** — todas as decisões de design (cor, tipografia, espaçamento) vivem em tokens TypeScript com `as const`. Componentes nunca usam valores brutos.

**Acessibilidade por padrão** — todos os componentes seguem WCAG 2.1 AA. Estados de foco visíveis, ARIA correto, contraste mínimo de 4.5:1, área de toque mínima de 44px.

**Tema claro e escuro** — troca via CSS custom properties no `:root`. Nenhum componente precisa saber em qual tema está.

## Estrutura do projeto

```
src/
├── design-system/
│   ├── tokens/
│   │   ├── primitives/
│   │   │   └── colors.ts         # paleta bruta — nunca usada diretamente
│   │   └── semantic/
│   │       ├── colors.ts         # tokens com intenção (action, danger, text...)
│   │       ├── typography.ts     # escala de fonte, pesos, line-height
│   │       └── spacing.ts        # escala de 4px + border radius
│   ├── components/
│   │   ├── atoms/                # Button, Input, Text, Badge
│   │   └── molecules/            # FormField, Card
│   └── theme/
│       ├── GlobalStyles.tsx      # injeta CSS custom properties no :root
│       └── ThemeProvider.tsx     # contexto de tema com toggle
├── app/
│   └── App.tsx
└── main.tsx
```

## Como rodar

```bash
# instalar dependências
npm install

# servidor de desenvolvimento (abre em http://localhost:5173)
npm run dev

# checar tipos TypeScript
npx tsc --noEmit

# lint
npm run lint

# formatar código
npm run format

# build de produção
npm run build
```

## Módulos do plano de estudos

| Módulo | Conteúdo | Status |
|--------|----------|--------|
| R1 | Design System — tokens, átomos, tema | 🔨 Em andamento |
| R2 | Estado avançado — Zustand, Context, derived state | ⏳ Próximo |
| R3 | Padrões de componentes — Compound, Headless, HOC | ⏳ |
| R4 | Performance — memo, Suspense, lazy, profiling | ⏳ |

## Acessibilidade

Todos os componentes são testados com:

- Navegação completa por teclado (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Esc`)
- Leitores de tela (VoiceOver / NVDA)
- Contraste WCAG AA (mínimo 4.5:1 para texto normal, 3:1 para texto grande)
- Área de toque mínima de 44×44px em elementos interativos

## Convenção de commits

```
feat:      nova funcionalidade
fix:       correção de bug
chore:     configuração, dependências, build
refactor:  mudança sem alterar comportamento externo
docs:      documentação
style:     formatação, sem alteração de lógica
```

## Licença

MIT