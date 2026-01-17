# Message Writer - MVP Definition

## 1. MVP Capsule

| # | Item | Usage/Description |
|---|---|---|
| 1 | **Goal (Outcome)** | Persona-based message style transformation tool MVP |
| 2 | **Persona/Target** | Individual User (Self) |
| 3 | **Core Value** | Instantly transform rambling messages into recipient-tailored styles |
| 4 | **EPIC-1** | Message transformation and persona management |
| 5 | **FEAT-1** | Input Message -> Select Persona -> Transform -> Copy Result |
| 6 | **North Star Metric** | Daily transformation count |
| 7 | **Leading Indicators** | 1. Persona usage diversity<br>2. Custom persona creation count |
| 8 | **Non-goals** | 1. Email/SMS sending (Copy only for MVP)<br>2. Login/Account system<br>3. History storage |
| 9 | **NFR Top 2** | 1. Response time < 3s<br>2. Mobile responsive UI |
| 10 | **Data Sensitivity** | No PII stored on server (LocalStorage only) |
| 11 | **Top Risk** | Gemini API failure/latency -> Mitigation: Error UI + Retry button |
| 12 | **7-Day Actions** | Day 1-2: Design/UI<br>Day 3-5: Core Features (Gemini Integration)<br>Day 6-7: Polishing & Deployment |

---

## 2. Decision Log

| ID | Item | Selection | Rationale | Alternatives |
|---|---|---|---|---|
| **D-01** | Project Name | **Message Writer** | User decision | - |
| **D-02** | Usage Type | **Personal Single User** | Simple MVP, no auth needed | Multi-user SaaS |
| **D-03** | LLM Provider | **Google Gemini API** | User preference | OpenAI, Claude |
| **D-04** | AI Model | **gemini-3-flash-preview** | User selection (Speed/Cost) | gemini-1.5-flash, gemini-1.5-pro |
| **D-05** | MVP Scope | **Transform + Copy + Persona Mgmt** | Focus on core value, no sending integration yet | Email_SMS integration |
| **D-06** | Persona Strategy | **Default 5 + Custom** | Provide immediate value + flexibility | Fixed only, Custom only |
| **D-07** | Data Storage | **LocalStorage + Export** | Zero backend simple architecture | SQLite, Supabase |
| **D-08** | Timeline | **1 Week** | Fast iteration with AI | - |
| **D-09** | Tech Stack | **Next.js + TS + Tailwind + shadcn/ui** | AI-friendly, rapid UI dev, modern standard | Vite + React |

---

## 3. Tech Stack Strategy

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **State/Storage**: React Context + LocalStorage
- **AI Integration**: Google Generative AI SDK (`@google/generative-ai`)
