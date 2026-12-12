# Design Document

## Overview

Campus Companion is a React + Vite + TypeScript single-page application. All state lives in the browser using localStorage, accessed exclusively through a swappable Storage Adapter. The AI Assistant uses a Mock AI Service behind an AI Provider Adapter interface, so a real provider can be plugged in by replacing one file. The UI uses CSS custom properties (design tokens) with CSS Modules for per-component styles and ships with pre-seeded sample data for hackathon demonstrations.

The key architectural decisions are:

- **Feature-first folder structure** — each module lives in `src/features/<name>/` with its own components, hooks, and local types.
- **Adapter pattern for storage and AI** — both layers are accessed through interfaces; concrete implementations live in `src/services/`.
- **Context + custom hooks for shared state** — no external state library needed at MVP scale; React Context provides cross-feature data (tasks, notes, timetable, theme).
- **CSS custom properties as design tokens** — a single `:root` block defines the full colour palette, typography scale, and spacing scale; dark mode is a data attribute swap.

---

## Architecture

```mermaid
graph TD
  subgraph Browser
    App["App (router + providers)"]
    App --> Dashboard
    App --> AssignmentTracker["Assignment Tracker"]
    App --> TimetablePlanner["Timetable Planner"]
    App --> Notes
    App --> AIAssistant["AI Assistant"]
  end

  subgraph Contexts
    TaskCtx["TaskContext"]
    NoteCtx["NoteContext"]
    TimetableCtx["TimetableContext"]
    ThemeCtx["ThemeContext"]
  end

  subgraph Services
    StorageAdapter["StorageAdapter (interface)"]
    LocalStorageImpl["LocalStorageService (impl)"]
    AIAdapter["AIProviderAdapter (interface)"]
    MockAI["MockAIService (impl)"]
  end

  Dashboard --> TaskCtx
  AssignmentTracker --> TaskCtx
  Notes --> NoteCtx
  TimetablePlanner --> TimetableCtx

  TaskCtx --> StorageAdapter
  NoteCtx --> StorageAdapter
  TimetableCtx --> StorageAdapter
  ThemeCtx --> StorageAdapter

  StorageAdapter --> LocalStorageImpl

  AIAssistant --> AIAdapter
  AIAdapter --> MockAI
```

---

## Folder Structure

```
src/
├── assets/                   # Static images, icons, SVG illustrations
├── components/               # Shared UI primitives (Button, Modal, Badge, etc.)
│   ├── Button/
│   ├── Modal/
│   ├── Badge/
│   ├── EmptyState/
│   └── Sidebar/
├── features/
│   ├── dashboard/
│   │   ├── Dashboard.tsx
│   │   ├── StatsCard.tsx
│   │   ├── UpcomingTaskList.tsx
│   │   └── dashboard.module.css
│   ├── assignments/
│   │   ├── AssignmentTracker.tsx
│   │   ├── TaskCard.tsx
│   │   ├── TaskForm.tsx
│   │   ├── TaskFilters.tsx
│   │   └── assignments.module.css
│   ├── timetable/
│   │   ├── TimetablePlanner.tsx
│   │   ├── WeekGrid.tsx
│   │   ├── TimeBlock.tsx
│   │   ├── BlockForm.tsx
│   │   └── timetable.module.css
│   ├── notes/
│   │   ├── NotesView.tsx
│   │   ├── NoteCard.tsx
│   │   ├── NoteForm.tsx
│   │   ├── NoteDetail.tsx
│   │   └── notes.module.css
│   └── assistant/
│       ├── AIAssistant.tsx
│       ├── ChatMessage.tsx
│       ├── PromptChips.tsx
│       └── assistant.module.css
├── contexts/
│   ├── TaskContext.tsx
│   ├── NoteContext.tsx
│   ├── TimetableContext.tsx
│   └── ThemeContext.tsx
├── services/
│   ├── storage/
│   │   ├── StorageAdapter.ts       # interface IStorageAdapter
│   │   ├── LocalStorageService.ts  # concrete impl
│   │   └── index.ts                # export active impl
│   └── ai/
│       ├── AIProviderAdapter.ts    # interface IAIProvider
│       ├── MockAIService.ts        # concrete impl
│       └── index.ts                # export active impl
├── data/
│   └── sampleData.ts               # seed tasks, notes, timetable blocks
├── types/
│   ├── task.ts
│   ├── note.ts
│   ├── timetable.ts
│   └── chat.ts
├── hooks/
│   └── useLocalStorageSeed.ts      # seeds data on first load
├── styles/
│   ├── tokens.css                  # design tokens (:root + [data-theme="dark"])
│   ├── global.css
│   └── typography.css
├── App.tsx
└── main.tsx
```

---

## Components and Interfaces

### Shared UI Primitives

| Component | Props | Purpose |
|---|---|---|
| `Button` | `variant`, `size`, `onClick`, `disabled`, `children` | Primary, secondary, ghost variants |
| `Modal` | `isOpen`, `onClose`, `title`, `children` | Accessible dialog wrapper |
| `Badge` | `label`, `variant` (priority/subject/status) | Coloured pill label |
| `EmptyState` | `icon`, `title`, `message`, `action?` | Zero-data view placeholder |
| `Sidebar` | `activeView`, `onNavigate`, `isOpen`, `onToggle` | Left nav + mobile drawer |

### Feature Components (key interfaces)

```typescript
// TaskCard
interface TaskCardProps {
  task: Task;
  onComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

// TaskForm (add + edit)
interface TaskFormProps {
  initialValues?: Partial<Task>;
  onSubmit: (values: TaskFormValues) => void;
  onCancel: () => void;
}

// WeekGrid cell click
interface SlotClickPayload {
  day: DayOfWeek;   // 'Mon' | 'Tue' | ... | 'Sun'
  hour: number;     // 7–21
}

// ChatMessage
interface ChatMessageProps {
  message: ChatMessage;  // { id, role: 'user'|'assistant', text, timestamp }
}
```

---

## Data Models

```typescript
// src/types/task.ts
export type Priority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'pending' | 'completed';

export interface Task {
  id: string;           // uuid v4
  title: string;
  subject: string;
  dueDate: string;      // ISO 8601 date string 'YYYY-MM-DD'
  priority: Priority;
  status: TaskStatus;
  description?: string;
  createdAt: string;    // ISO 8601
  updatedAt: string;    // ISO 8601
}

// src/types/note.ts
export interface Note {
  id: string;
  title: string;
  body: string;
  subject: string;
  createdAt: string;
  updatedAt: string;
}

// src/types/timetable.ts
export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface TimeBlock {
  id: string;
  day: DayOfWeek;
  hour: number;        // 7–21 (start hour, block occupies that 1-hour slot)
  subject: string;
  label: string;
  colour: string;      // hex or CSS colour string
}

// src/types/chat.ts
export type MessageRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: string;   // ISO 8601
}
```

---

## Service Interfaces

### Storage Adapter

```typescript
// src/services/storage/StorageAdapter.ts
export interface IStorageAdapter {
  get<T>(key: string): T | null;
  set<T>(key: string, value: T): void;
  remove(key: string): void;
  clear(): void;
}
```

`LocalStorageService` implements this interface using `window.localStorage` with JSON serialisation. To migrate to AWS (e.g. API Gateway + DynamoDB), a developer replaces `src/services/storage/index.ts` export with an HTTP-backed implementation — no feature component changes required.

**Storage keys:**

| Key | Value type |
|---|---|
| `cc_tasks` | `Task[]` |
| `cc_notes` | `Note[]` |
| `cc_timetable` | `TimeBlock[]` |
| `cc_theme` | `'light' \| 'dark'` |
| `cc_seeded` | `boolean` |

### AI Provider Adapter

```typescript
// src/services/ai/AIProviderAdapter.ts
export interface IAIProvider {
  sendMessage(userText: string, history: ChatMessage[]): Promise<string>;
}
```

`MockAIService` matches user messages against keyword patterns and returns canned, contextually relevant responses with a 600–1200 ms simulated delay. The response library covers study tips, assignment questions, campus life, time management, and subject-specific help. To plug in OpenAI, a developer creates `OpenAIService.ts` implementing `IAIProvider` and updates `src/services/ai/index.ts` — the `AIAssistant` feature component is unchanged.

---

## State Management

Each data domain has a React Context with a typed reducer:

| Context | State | Actions |
|---|---|---|
| `TaskContext` | `tasks: Task[]` | `ADD_TASK`, `UPDATE_TASK`, `DELETE_TASK`, `TOGGLE_COMPLETE` |
| `NoteContext` | `notes: Note[]` | `ADD_NOTE`, `UPDATE_NOTE`, `DELETE_NOTE` |
| `TimetableContext` | `blocks: TimeBlock[]` | `ADD_BLOCK`, `UPDATE_BLOCK`, `DELETE_BLOCK`, `CLEAR_WEEK` |
| `ThemeContext` | `theme: 'light' \| 'dark'` | `TOGGLE_THEME`, `SET_THEME` |

Each context's reducer persists state changes to storage through the Storage Adapter after every action. On mount, the context reads its initial state from storage (or falls back to an empty array).

---

## Design System

All visual constants are CSS custom properties defined in `src/styles/tokens.css`:

```css
:root {
  /* Colour palette */
  --color-primary:        #6366f1;   /* Indigo 500 */
  --color-primary-dark:   #4f46e5;   /* Indigo 600 */
  --color-accent:         #06b6d4;   /* Cyan 500   */
  --color-success:        #22c55e;
  --color-warning:        #f59e0b;
  --color-danger:         #ef4444;

  /* Semantic surface colours (light mode) */
  --color-bg:             #f8fafc;
  --color-surface:        #ffffff;
  --color-surface-raised: #f1f5f9;
  --color-border:         #e2e8f0;
  --color-text-primary:   #0f172a;
  --color-text-secondary: #64748b;
  --color-text-muted:     #94a3b8;

  /* Sidebar */
  --sidebar-width:        240px;
  --sidebar-bg:           #1e1b4b;   /* Deep indigo */
  --sidebar-text:         #c7d2fe;
  --sidebar-active-bg:    #6366f1;
  --sidebar-active-text:  #ffffff;

  /* Priority colours */
  --priority-high:        #ef4444;
  --priority-medium:      #f59e0b;
  --priority-low:         #22c55e;

  /* Typography */
  --font-sans:   'Inter', system-ui, sans-serif;
  --font-mono:   'JetBrains Mono', monospace;
  --text-xs:    0.75rem;
  --text-sm:    0.875rem;
  --text-base:  1rem;
  --text-lg:    1.125rem;
  --text-xl:    1.25rem;
  --text-2xl:   1.5rem;
  --text-3xl:   1.875rem;

  /* Spacing scale (multiples of 4 px) */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;

  /* Radius & shadow */
  --radius-sm:  0.25rem;
  --radius-md:  0.5rem;
  --radius-lg:  1rem;
  --shadow-sm:  0 1px 3px rgba(0,0,0,.08);
  --shadow-md:  0 4px 12px rgba(0,0,0,.12);
}

[data-theme="dark"] {
  --color-bg:             #0f172a;
  --color-surface:        #1e293b;
  --color-surface-raised: #334155;
  --color-border:         #334155;
  --color-text-primary:   #f1f5f9;
  --color-text-secondary: #94a3b8;
  --color-text-muted:     #64748b;
}
```

---

## Routing

Client-side routing is implemented with React state (no React Router dependency at MVP) — `App.tsx` holds a `currentView` state string and renders the matching feature component. Each `Sidebar` link calls `setCurrentView`. This keeps the bundle small and avoids router configuration for a hackathon demo. If deep linking is needed, React Router v6 can be added later.

```typescript
type View = 'dashboard' | 'assignments' | 'timetable' | 'notes' | 'assistant';
```

---

## Responsive Layout

```
≥ 1024 px  → sidebar fixed left (240 px) + main content fills remaining width
768–1023 px → sidebar collapses to icon-only rail (56 px)
< 768 px   → sidebar hidden; top app bar with hamburger; drawer overlay on open
```

The breakpoints are enforced with CSS custom properties and a single `@media` block in `Sidebar/sidebar.module.css`.

---

## Sample Data

`src/data/sampleData.ts` exports three arrays seeded on first load by `useLocalStorageSeed`:

**Tasks (8 items)**
- CS101 Algorithm Analysis — High priority, due in 2 days
- Mathematics Problem Set — High priority, due tomorrow
- Physics Lab Report — Medium priority, due in 4 days
- English Essay Draft — Medium priority, due in 1 week
- Database Design Project — High priority, due in 3 days
- Chemistry Quiz Prep — Low priority, due in 5 days
- History Reading Assignment — Low priority, due in 10 days
- Software Engineering Report — Medium priority, due yesterday (overdue, to test red indicator)

**Notes (4 items)**
- "Big O Notation Cheat Sheet" — Computer Science
- "Calculus Integration Formulas" — Mathematics
- "Newton's Laws Summary" — Physics
- "Essay Structure Guide" — English

**Timetable blocks (12 blocks)**
- Mon–Fri: 2 class slots + 1 study slot per active day, covering CS, Math, Physics, English

---

## Error Handling

| Scenario | Handling |
|---|---|
| localStorage unavailable (private browsing with quota 0) | Storage Adapter catches the `QuotaExceededError`; Context falls back to in-memory state; a non-blocking toast warns the student that data will not persist |
| Task / note / block form validation failure | Inline error messages beneath each invalid field; form is not submitted |
| Delete confirmation | A `Modal` component confirms before any destructive action |
| Mock AI simulated error (1 in 10 chance in dev mode) | Error message displayed in the chat thread; input re-enabled |
| Unknown navigation view | Defaults to Dashboard |

---

## Testing Strategy

Given the hackathon context and emphasis on a working MVP, the testing approach is pragmatic:

- **Unit tests** (Vitest + React Testing Library) for the two adapter services (`LocalStorageService`, `MockAIService`), all context reducers, and form validation logic.
- **Component smoke tests** for each feature's primary component (renders without crashing, shows empty state).
- **Manual integration testing** covers the full user journeys: add task → see on dashboard; add timetable block → persists on reload; send chat message → response displayed.

Property-based tests are not warranted here — the domain is UI state management (CRUD + display logic), which is better covered by example-based unit tests and manual walkthroughs.


---

## Correctness Properties

### Property 1: Storage round-trip fidelity

The Storage Adapter must serialise and deserialise any saved value without data loss. For any `Task`, `Note`, or `TimeBlock` value written to storage, reading it back must produce a value that is deeply equal to the original.

**Validates: Requirements 2.10, 3.7, 4.9, 7.3**

### Property 2: Task sort order invariant

The Dashboard's upcoming task list must always present tasks in ascending due-date order. For any set of pending tasks, the list rendered by the Dashboard must be sorted such that no task appears before another task with an earlier due date.

**Validates: Requirements 1.3**

### Property 3: Sample data seeded exactly once

The seed guard must ensure that sample data is written to storage at most once per browser origin. After the first load seeds data, subsequent calls to the seed hook must leave existing storage values unchanged.

**Validates: Requirements 8.1, 8.5**
