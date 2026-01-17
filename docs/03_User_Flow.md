# 03. User Flow

## MVP Capsule
*(See PRD for full Capsule)*

---

## Main Workflow

```mermaid
flowchart TD
    Start([Start App]) --> Load[Load Personas from LocalStorage]
    Load --> InitCheck{First Time?}
    InitCheck -- Yes --> Seed[Seed Default Personas]
    InitCheck -- No --> MainUI[Main Interface]
    Seed --> MainUI

    subgraph "Main Interaction"
    MainUI --> Input[Type Message]
    MainUI --> Select[Select Persona]
    Input --> Valid{Text > 0?}
    Select --> Valid
    Valid -- Yes --> ClickGen[Click 'Generate']
    ClickGen --> CallAPI[POST /api/generate]
    CallAPI --> Spin[Show Loading State]
    Spin --> Result{Success?}
    Result -- Yes --> Display[Show Transformed Text]
    Result -- No --> Error[Show Error Toaster]
    Display --> Copy[Click 'Copy']
    Copy --> Toaster[Show 'Copied!' Toast]
    end

    subgraph "Persona Management"
    MainUI --> ClickManage[Manage Personas]
    ClickManage --> List[List View]
    List --> ClickAdd[Add New]
    ClickAdd --> Form[Input Name/Prompt]
    Form --> Save[Save to LocalStorage]
    List --> ClickEdit[Edit Existing]
    List --> ClickDel[Delete Custom]
    end
```
