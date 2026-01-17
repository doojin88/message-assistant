# 01. Product Requirements Document (PRD)

## MVP Capsule
| # | Item | Usage/Description |
|---|---|---|
| 1 | **Goal** | Persona-based message style transformation tool MVP |
| 2 | **Target** | Individual User (Self) |
| 3 | **Core Value** | Instantly transform rambling messages into recipient-tailored styles |
| 4 | **Top EPIC** | EPIC-1: Message Transformation & Persona Management |
| 5 | **Top FEAT** | FEAT-1: Input -> Select -> Transform -> Copy |
| 6 | **North Star** | Daily transformation count |

---

## 1. Problem & Goals

### Problem
- Users often struggle to draft appropriate messages for different contexts (work, friends, formal).
- rewriting "rambling" thoughts into polished text takes time and mental energy.

### Goals
- **Minimize Friction**: transform rough thoughts into polished text in < 5 seconds.
- **Context Awareness**: Provide distinct styles (Personas) for different recipients.

### Non-Goals (MVP)
- Email/SMS sending integration (Copy to clipboard only).
- Multi-user support / Login.
- Persistent history storage (Server-side).

---

## 2. Personas & User Stories

### Target Persona: "The Efficient Communicator"
- **Profile**: Busy professional who communicates across various channels (Slack, Email, KakaoTalk).
- **Needs**: Fast conversion of "brain dump" into "professional" or "appropriate" text.

### User Stories
- **US-1**: As a user, I want to type a rough draft and have it rewritten so I don't have to worry about tone.
- **US-2**: As a user, I want to select a specific persona (e.g., "Polite Business") so the output matches the recipient.
- **US-3**: As a user, I want to create custom personas to suit my specific recurring needs.
- **US-4**: As a user, I want to copy the result with one click to paste it elsewhere.

---

## 3. Requirements (EPIC/FEAT/REQ)

### **EPIC-1: Core Message Transformation**

#### **FEAT-1: Message Transformation Flow**
- **REQ-1-1**: User finds a text area to input "Original Message".
- **REQ-1-2**: User selects a Persona from a list (Visual selector).
- **REQ-1-3**: User clicks "Generate" (or similar) to trigger AI transformation.
- **REQ-1-4**: System displays the "Transformed Message" in a read-only view.
- **REQ-1-5**: System provides a "Copy" button.
- **REQ-1-6**: System handles errors (API fail) gracefully with a retry option.

### **EPIC-2: Persona Management**

#### **FEAT-2: Persona Library**
- **REQ-2-1**: System provides 5 Default Personas:
  1. **Business Formal** (직장 상사/고객)
  2. **Friendly Informal** (친한 친구)
  3. **SNS Casual** (인스타/카톡)
  4. **Polite Honorific** (존댓말/CS)
  5. **Concise Report** (슬랙/보고)
- **REQ-2-2**: User can view a selected Persona's prompt/description.

#### **FEAT-3: Custom Persona (CRUD)**
- **REQ-3-1**: User can add a new Persona (Name, Description/Prompt, Icon/Color).
- **REQ-3-2**: User can edit existing Custom Personas.
- **REQ-3-3**: User can delete Custom Personas.
- **REQ-3-4**: Data is persisted in LocalStorage.

#### **FEAT-4: Data Export/Import**
- **REQ-4-1**: User can export all Personas to a JSON file (Backup).
- **REQ-4-2**: User can import Personas from a JSON file.

---

## 4. Success Metrics
- **North Star**: Daily Transformations per user.
- **Leading**:
  - click rate of "Copy" button (indicates satisfaction).
  - % of Custom Personas created vs Default usage.

## 5. Assumptions & Risks
- **RISK-1**: Gemini API latency might be high. -> **Mitigation**: Show skeleton loader / optimization.
- **RISK-2**: LocalStorage might be cleared. -> **Mitigation**: Warn user / Offer Export feature.
