# 04. Database Design (LocalStorage)

## Overview
Given the MVP requirement for **Personal Single User** usage without a backend database, we utilize **Browser LocalStorage** as the persistent store.

**Key:** `message-assistant-store-v1`

---

## ERD (Conceptual)

```mermaid
erDiagram
    APP_STATE ||--|{ PERSONA : contains
    APP_STATE {
        string selectedPersonaId
        string theme
    }
    PERSONA {
        string id PK
        string name
        string description
        string systemPrompt
        boolean isDefault
        string icon
        timestamp createdAt
    }
```

---

## JSON Structure

The data is stored as a serialized JSON object string in LocalStorage.

```json
{
  "state": {
    "personas": [
      {
        "id": "def-1",
        "name": "Business Formal",
        "description": "Polite and professional for work.",
        "systemPrompt": "Rewrite the following message to be professional, polite, and suitable for business context. Keep the meaning but fix grammar and tone.",
        "isDefault": true,
        "icon": "briefcase",
        "createdAt": 1700000000000
      },
      {
        "id": "cust-uuid-123",
        "name": "My Custom Tone",
        "description": "Short and punchy.",
        "systemPrompt": "Make it very short. Max 10 words.",
        "isDefault": false,
        "icon": "zap",
        "createdAt": 1700000001000
      }
    ],
    "selectedPersonaId": "def-1"
  },
  "version": 0
}
```

## Data Lifecycle
- **Initialization**: On first load, if `message-assistant-store-v1` is empty, populate with **Default 5 Personas**.
- **Update**: Any change (add/edit/delete) writes immediately to LocalStorage.
- **Export**: `JSON.stringify` the full state object to a file (`personas_backup.json`).
- **Import**: Setup logic to merge or overwrite existing state from uploaded JSON.
