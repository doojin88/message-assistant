# 06. TASKS

## Milestone 1: Project Setup & UI Skeleton

- [ ] **[TASK-001] Initialize Next.js Project**
  - Context: Setup standard Next.js App Router project.
  - Actions: `npx create-next-app@latest`, configure TS/Tailwind/ESLint.
  - Clean up default boilerplate page.

- [ ] **[TASK-002] Install Dependencies & shadcn/ui**
  - Context: UI Framework setup.
  - Actions: `npx shadcn@latest init`.
  - Add components: `button`, `textarea`, `card`, `dialog`, `input`, `label`, `toast`, `dropdown-menu`.
  - Install `lucide-react`, `@google/generative-ai`.

- [ ] **[TASK-003] Setup Store (LocalStorage Hook)**
  - Context: `02_TRD.md`, `04_Database_Design.md`
  - Actions: Create `usePersonaStore` or context using `zustand` or `react-hook-form` + persistence logic.
  - Implement "Seed Defaults" logic on mount.

## Milestone 2: Core Features (Frontend)

- [ ] **[TASK-004] Implement Persona Selector UI**
  - Context: `05_Design_System.md`
  - Actions: Create `PersonaGrid` component. Map through personas from store.
  - Handle Selection state.

- [ ] **[TASK-005] Implement Message Input & Output UI**
  - Context: `05_Design_System.md`
  - Actions: Create Main View with Split or Stacked layout.
  - Input Textarea + Copy Button for Output.

## Milestone 3: AI Integration

- [ ] **[TASK-006] Create API Route**
  - Context: `02_TRD.md` API Interface.
  - File: `src/app/api/generate/route.ts`
  - Logic: Receive `{ message, personaPrompt }`. Call Gemini API. Return string.
  - Verify `.env` handling.

- [ ] **[TASK-007] Connect Frontend to API**
  - Actions: Implement `handleGenerate` function.
  - Add Loading state (Skeleton/Spinner).
  - Add Error handling (Toast).

## Milestone 4: Persona Management (CRUD)

- [ ] **[TASK-008] Add/Edit Persona Dialog**
  - Actions: Create Modal for Persona details (Name, Prompt).
  - Update Store logic (Add to array).

- [ ] **[TASK-009] Delete/Reset Logic**
  - Actions: Allow deleting Custom personas. Prevent deleting Defaults.

## Milestone 5: Polish & Ship

- [ ] **[TASK-010] Mobile Responsiveness Check**
  - Verify layout on < 375px screens.

- [ ] **[TASK-011] Export/Import Feature**
  - Context: `REQ-4-1`, `REQ-4-2`
  - Logic: Download JSON, Read JSON and merge.

- [ ] **[TASK-012] Readme & Cleanup**
  - Update README with setup instructions.
