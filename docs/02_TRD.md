# 02. Technical Requirements Document (TRD)

## MVP Capsule
*(See PRD for full Capsule)*

---

## 1. Architecture Overview

### High-Level Diagram
```mermaid
graph LR
    User[User Browser] -- HTTPS --> NextJS[Next.js App (Vercel/Local)]
    NextJS -- API Route --> Gemini[Google Gemini API]
    User -- Read/Write --> LS[(LocalStorage)]
```

- **Client-Side**: React (Next.js App Router), Tailwind CSS, shadcn/ui.
- **Server-Side**: Next.js API Routes (acting as proxy to hide API Key and handle requests).
- **Data Store**: Browser LocalStorage for Personas. No server-side DB.

---

## 2. Technology Stack (Option A - Selected)

| Component | Choice | Rationale |
|---|---|---|
| **Framework** | **Next.js 14+** (App Router) | React standard, built-in API routes, easy deployment. |
| **Language** | **TypeScript** | Type safety, maintainability. |
| **Styling** | **Tailwind CSS** | Rapid UI development, consistency. |
| **UI Lib** | **shadcn/ui** | Accessible, copy-paste components, customizable. |
| **State** | **React Context + Hooks** | Sufficient for MVP complexity. |
| **AI SDK** | **Google Generative AI SDK** | Official SDK for Gemini. |
| **Icons** | **Lucide React** | Standard in shadcn/ui. |

---

## 3. Data Model (LocalStorage)

### Schema: `message-assistant-store`
```typescript
interface Persona {
  id: string;          // UUID
  name: string;        // Display Name
  description: string; // Tooltip/Subtext
  systemPrompt: string;// The instruction for the AI
  isDefault: boolean;  // Prevent deletion of defaults
  icon?: string;       // Emoji or Icon name
}

interface AppState {
  personas: Persona[];
  selectedPersonaId: string | null;
  history?: { original: string, transformed: string, timestamp: number }[]; // Optional/Future
}
```

---

## 4. API Interface (Internal)

### `POST /api/generate`
- **Request**:
  ```json
  {
    "message": "original user message",
    "personaPrompt": "system prompt of selected persona"
  }
  ```
- **Response**:
  ```json
  {
    "result": "transformed message",
    "error": null
  }
  ```
- **Security**:
  - Rate Limiting (Basic IP based or simple throttle if needed).
  - Validation: Ensure message length < 2000 chars.

---

## 5. NFR (Non-Functional Requirements)

- **NFR-1 (Performance)**: Transformation response time should be < 3s (dependent on Gemini).
- **NFR-2 (Compatibility)**: Mobile-optimized (Touch friendly targets).
- **NFR-3 (Availability)**: Graceful degradation if API is down (Error toast).
- **NFR-4 (Privacy)**: Do not log user inputs on server logs (Keep ephemeral).

---

## 6. Security & Env
- **API Key**: `GEMINI_API_KEY` stored in `.env.local` (Server-side only).
- **CORS**: Restrict API calls to same origin.
