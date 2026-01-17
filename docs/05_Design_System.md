# 05. Design System

## Overview
Built upon **shadcn/ui** default theme with a focus on **Simplicity, Readability, and Speed**.

---

## 1. Color Palette (Tailwind / CSS Variables)

Based on standard shadcn `zinc` or `slate` theme.

| Token | Usage | Value (Approx) |
|---|---|---|
| `primary` | Call to Action (Generate) | Black/Dark Slate (`#0f172a`) |
| `primary-foreground` | Text on CTA | White (`#ffffff`) |
| `secondary` | Persona Cards (Unselected) | Light Gray (`#f1f5f9`) |
| `accent` | Selected Persona Highlight | Blue/Indigo tint (`#e0e7ff`) |
| `destructive` | Delete actions | Red (`#ef4444`) |

## 2. Typography

Font Family: **Inter** (Next.js default) or **Pretendard** (for Korean optimization if desired).

| Scale | Weight | Size | Usage |
|---|---|---|---|
| `h1` | Bold | 24px | Page Title |
| `h2` | Semibold | 20px | Section Headers |
| `h3` | Medium | 16px | Persona Names |
| `body` | Regular | 14px/16px | Inputs, Descriptions |
| `small` | Regular | 12px | Helper text |

## 3. Component Guidelines

### **Input Area**
- **Textarea**: Large, clear focus ring. Placeholder: "무슨 말을 전하고 싶으신가요? (예: 내일 회의 늦는다고 말해줘)"
- **Validation**: Show char count (0/2000).

### **Persona Selector**
- **Card-based Grid**:
  - **Grid**: 2 or 3 columns on Desktop, 1 column on Mobile.
  - **Card**: Icon + Name + Short Desc.
  - **State**: Default (Gray border), Selected (Primary border + Accent bg).

### **Output Area**
- **Look**: Distinct from Input (e.g., Light Blue background or different border style) to verify it's the "Result".
- **Actions**: Floating "Copy" button top-right.

### **Loading State**
- **Skeleton**: Use `<Skeleton />` for the Output area while generating.
- **Icon**: Spinning Loader inside the Generate button.

## 4. Layout (Responsive)
- **Container**: Max-width `max-w-2xl` (Centered). Focus on single-column vertical flow.
- **Mobile**: Full width inputs, sticky Generate button if content is long (optional).
