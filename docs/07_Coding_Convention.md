# 07. Coding Convention & AI Collaboration Guide

## 1. Codebase Structure
```
src/
├── app/
│   ├── api/          # Next.js API Routes
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Main Pgae
├── components/
│   ├── ui/           # shadcn/ui components (Do not modify manually unless necessary)
│   └── features/     # Feature-specific components (PersonaGrid, MessageInput)
├── hooks/            # Custom hooks (useConfig, usePersonaStore)
├── lib/
│   ├── utils.ts      # cn() etc.
│   └── gemini.ts     # AI SDK wrappers
├── types/            # TypeScript interfaces
└── styles/           # Global styles
```

## 2. Coding Standards

### TypeScript
- **Strict Mode**: ON. No `any`. Use `unknown` if necessary or proper interfaces.
- **Interfaces**: Prefix with `I` is **deprecated**. Use `TargetName` directly. e.g., `Persona`, not `IPersona`.
- **Exports**: Named exports preferred over default exports for components.

### React / Next.js
- **Server vs Client**: Default to Server Components. Add `"use client"` only when interactive (State, Effects).
- **Hooks**: Logic separation. Complex logic goes into `hooks/`.
- **Styling**: `tailwind-merge` (`cn`) for class composition.

### Naming
- **Components**: PascalCase (e.g., `PersonaCard.tsx`)
- **Functions/Vars**: camelCase (e.g., `handleGenerate`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `DEFAULT_PERSONAS`)

## 3. AI Collaboration Rules (for "Cursor" or "Windsurf")

1. **"Don't Trust, Verify"**: Always verify the import paths of generated code. Next.js App Router alias `@/` should be used.
2. **Context First**: When asking for changes, refer to `TASKS.md` ID (e.g., "Implement TASK-006").
3. **Keep it Simple**: Do not over-engineer. Follow MVP constraints (LocalStorage, etc.).
4. **Docs Update**: If code structure changes significantly, update `06_TASKS.md` or `02_TRD.md`.
