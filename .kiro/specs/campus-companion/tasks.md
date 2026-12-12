# Implementation Plan: Campus Companion

## Overview

Implement Campus Companion as a React + Vite + TypeScript SPA. Work proceeds in dependency order: scaffold → types → services → contexts → shared UI → app shell → features → integration. All tasks are concrete coding or testing work. Optional tasks are marked with `*`.

## Tasks

- [x] 1. Project scaffolding and configuration
  - [x] 1.1. Bootstrap Vite + React + TypeScript project with strict mode in the workspace root
    _Requirements: 7.1_
  - [x] 1.2. Install dependencies: React, TypeScript, Vite; add `uuid` and `@types/uuid` for ID generation
    _Requirements: 7.1_
  - [x] 1.3. Create the full `src/` folder structure (`features/`, `components/`, `contexts/`, `services/`, `data/`, `types/`, `hooks/`, `styles/`, `assets/`)
    _Requirements: 7.4_
  - [x] 1.4. Write CSS design tokens file (`src/styles/tokens.css`) with the full colour palette, typography scale, spacing scale, sidebar colours, priority colours, and light/dark mode variables
    _Requirements: 6.5, 6.6_
  - [x] 1.5. Write `src/styles/global.css` and `src/styles/typography.css`; import both in `main.tsx`
    _Requirements: 6.5_
  - [x] 1.6. Verify project builds with `vite build` and runs with `vite` with zero TypeScript errors
    _Requirements: 7.7_

- [x] 2. Shared TypeScript types
  - [x] 2.1. Define `Task`, `Priority`, `TaskStatus` interfaces in `src/types/task.ts`
    _Requirements: 2.2, 2.9_
  - [x] 2.2. Define `Note` interface in `src/types/note.ts`
    _Requirements: 4.2_
  - [x] 2.3. Define `TimeBlock` and `DayOfWeek` types in `src/types/timetable.ts`
    _Requirements: 3.3_
  - [x] 2.4. Define `ChatMessage` and `MessageRole` types in `src/types/chat.ts`
    _Requirements: 5.5_

- [x] 3. Storage Adapter service
  - [x] 3.1. Write `IStorageAdapter` interface in `src/services/storage/StorageAdapter.ts` with `get`, `set`, `remove`, and `clear` methods
    _Requirements: 7.3_
  - [x] 3.2. Implement `LocalStorageService` in `src/services/storage/LocalStorageService.ts` with JSON serialisation and `QuotaExceededError` handling
    _Requirements: 2.10, 3.7, 4.9, 7.5_
  - [x] 3.3. Export the active storage implementation from `src/services/storage/index.ts`
    _Requirements: 7.3_
  - [x] 3.4. Write unit tests for `LocalStorageService` covering get/set/remove/clear and storage-unavailable fallback
    _Requirements: 7.3_

- [x] 4. AI Provider Adapter service
  - [x] 4.1. Write `IAIProvider` interface in `src/services/ai/AIProviderAdapter.ts` with a `sendMessage(userText, history)` method returning `Promise<string>`
    _Requirements: 5.4_
  - [x] 4.2. Implement `MockAIService` in `src/services/ai/MockAIService.ts` with keyword-pattern matching, a 600–1200 ms simulated delay, and a response library covering study tips, assignments, campus life, time management, and subject-specific help
    _Requirements: 5.3_
  - [x] 4.3. Export the active AI implementation from `src/services/ai/index.ts`
    _Requirements: 5.4_
  - [x] 4.4. Write unit tests for `MockAIService` covering response resolution, delay timing, and error simulation
    _Requirements: 5.3, 5.6_

- [x] 5. Sample data and seed hook
  - [x] 5.1. Write `src/data/sampleData.ts` exporting 8 sample tasks (mixed priorities, subjects, and due dates including one overdue), 4 notes, and 12 timetable blocks across Monday–Friday
    _Requirements: 8.1, 8.2, 8.3, 8.4_
  - [x] 5.2. Write `src/hooks/useLocalStorageSeed.ts` that seeds all sample data on first load (checks `cc_seeded` flag) and exposes a `resetToSampleData` utility function
    _Requirements: 8.1, 8.5, 8.6_

- [x] 6. React Contexts
  - [x] 6.1. Implement `ThemeContext` with `TOGGLE_THEME` / `SET_THEME` actions, OS preference detection on first load, and localStorage persistence
    _Requirements: 6.6, 6.7_
  - [x] 6.2. Implement `TaskContext` with `ADD_TASK`, `UPDATE_TASK`, `DELETE_TASK`, `TOGGLE_COMPLETE` actions; read initial state from storage; persist on every action
    _Requirements: 2.2, 2.4, 2.6, 2.7, 2.10_
  - [x] 6.3. Implement `NoteContext` with `ADD_NOTE`, `UPDATE_NOTE`, `DELETE_NOTE` actions; read initial state from storage; persist on every action
    _Requirements: 4.2, 4.7, 4.8, 4.9_
  - [x] 6.4. Implement `TimetableContext` with `ADD_BLOCK`, `UPDATE_BLOCK`, `DELETE_BLOCK`, `CLEAR_WEEK` actions; read initial state from storage; persist on every action
    _Requirements: 3.3, 3.6, 3.7, 3.8_
  - [x] 6.5. Write unit tests for all four context reducers covering every action type and edge cases (empty state, non-existent ID)
    _Requirements: 2.3, 3.5, 4.3_

- [x] 7. Shared UI components
  - [x] 7.1. Implement `Button` component with `primary`, `secondary`, and `ghost` variants and `small`/`medium`/`large` sizes
    _Requirements: 6.5_
  - [x] 7.2. Implement `Modal` component as an accessible dialog with focus trap, `Escape` key close, and backdrop click close
    _Requirements: 2.7, 3.8, 4.7_
  - [x] 7.3. Implement `Badge` component for priority (High/Medium/Low), subject tag, and status variants
    _Requirements: 2.9, 4.4_
  - [x] 7.4. Implement `EmptyState` component with an icon slot, title, message, and optional action button
    _Requirements: 1.7, 6.8_
  - [x] 7.5. Implement `Sidebar` component with navigation links, active-link highlighting, collapse-to-drawer behaviour below 768 px, and a hamburger toggle button
    _Requirements: 6.1, 6.3, 6.4_

- [x] 8. App shell and routing
  - [x] 8.1. Implement `App.tsx` with `currentView` state, all context providers wrapping the tree, `Sidebar`, and conditional feature-component rendering
    _Requirements: 6.1, 6.2_
  - [x] 8.2. Apply the active theme via a `data-theme` attribute on `<html>` driven by `ThemeContext`
    _Requirements: 6.6, 6.7_
  - [x] 8.3. Add a theme toggle button in the Sidebar footer
    _Requirements: 6.6_

- [x] 9. Dashboard feature
  - [x] 9.1. Implement `StatsCard` component showing count of tasks due in the next 7 days, total pending tasks, and completed tasks
    _Requirements: 1.2_
  - [x] 9.2. Implement `UpcomingTaskList` component rendering the next 5 tasks sorted by ascending due date, with overdue tasks highlighted in red
    _Requirements: 1.3, 1.4_
  - [x] 9.3. Implement `Dashboard.tsx` with the motivational greeting (including current date), stats cards, upcoming task list, quick-add button, and empty state
    _Requirements: 1.1, 1.5, 1.6, 1.7_

- [x] 10. Assignment Tracker feature
  - [x] 10.1. Implement `TaskForm` component with title, subject, due date picker, priority selector, and optional description; include inline validation for missing title and due date
    _Requirements: 2.2, 2.3, 2.5_
  - [x] 10.2. Implement `TaskFilters` component with filter controls for subject, priority, and completion status
    _Requirements: 2.8_
  - [x] 10.3. Implement `TaskCard` component displaying title, subject badge, due date, priority badge, completion checkbox, and edit/delete action buttons
    _Requirements: 2.4, 2.9_
  - [x] 10.4. Implement `AssignmentTracker.tsx` orchestrating the form (add mode), filter bar, active task list, completed task section, edit modal, and delete confirmation modal
    _Requirements: 2.1, 2.4, 2.6, 2.7, 2.8_
  - [x] 10.5. Write unit tests for `TaskForm` validation logic (empty title, empty due date, valid submission)
    _Requirements: 2.3_

- [x] 11. Timetable Planner feature
  - [x] 11.1. Implement `WeekGrid` component rendering a 7-column × 15-row grid (Mon–Sun, 07:00–21:00) with column headers and time labels
    _Requirements: 3.2_
  - [x] 11.2. Implement `TimeBlock` component rendered inside a grid cell, showing subject, label, and block colour; supports click to edit/delete
    _Requirements: 3.4, 3.6_
  - [x] 11.3. Implement `BlockForm` component with subject name (required), label, and colour picker; include validation for missing subject name
    _Requirements: 3.3, 3.5_
  - [x] 11.4. Implement `TimetablePlanner.tsx` wiring up grid cell clicks (open add form), block clicks (open edit/delete modal), and the "Clear Week" action with confirmation
    _Requirements: 3.1, 3.3, 3.6, 3.8_

- [x] 12. Notes feature
  - [x] 12.1. Implement `NoteForm` component with title, body textarea, and subject tag input; include validation for missing title or body
    _Requirements: 4.2, 4.3_
  - [x] 12.2. Implement `NoteCard` component displaying title, subject badge, and a truncated body preview
    _Requirements: 4.4_
  - [x] 12.3. Implement `NoteDetail` component rendering the full note title, body, subject tag, and an edit/delete action bar
    _Requirements: 4.6, 4.7, 4.8_
  - [x] 12.4. Implement the real-time search bar that filters the note list by title or body content as the student types
    _Requirements: 4.5_
  - [x] 12.5. Implement `NotesView.tsx` wiring up the search bar, note list (with empty state), add-note form, note detail panel, edit modal, and delete confirmation
    _Requirements: 4.1, 4.5, 4.7, 4.8_

- [x] 13. AI Assistant feature
  - [x] 13.1. Implement `PromptChips` component rendering 4–6 suggested starter questions as clickable chips that pre-fill the input
    _Requirements: 5.7_
  - [x] 13.2. Implement `ChatMessage` component rendering user and assistant bubbles with distinct background colours, role labels, and timestamps
    _Requirements: 5.5_
  - [x] 13.3. Implement `AIAssistant.tsx` with the conversation thread, input field, send button, loading indicator (disable input while waiting), "Clear Chat" button, and error display
    _Requirements: 5.1, 5.2, 5.3, 5.5, 5.6_
  - [x] 13.4. Wire the input submission to the AI Provider Adapter; handle resolved responses and rejected promises according to the error-handling spec
    _Requirements: 5.4, 5.6, 5.8_

- [x] 14. Integration and polish
  - [x] 14.1. Verify the seed hook runs on first load and all sample data appears correctly across Dashboard, Assignment Tracker, Timetable, and Notes
    _Requirements: 8.1, 8.2, 8.3, 8.4_
  - [x] 14.2. Test all localStorage persistence: add data, reload page, confirm data survives; test `cc_seeded` guard prevents double-seeding
    _Requirements: 2.10, 3.7, 4.9, 8.5_
  - [x] 14.3. Test responsive layout at 1280 px, 900 px, and 375 px; fix any overflow or overlap issues in Sidebar, WeekGrid, and task cards
    _Requirements: 6.4_
  - [x] 14.4. Test light/dark mode toggle and OS preference detection; confirm all surfaces use token variables with no hard-coded colours remaining
    _Requirements: 6.6, 6.7_
  - [x] 14.5. Run `vite build` and confirm zero TypeScript errors and zero console errors in the production bundle
    _Requirements: 7.7_
  - [x]* 14.6. Add the hidden "Reset to Sample Data" utility button (small muted text link in Sidebar footer) that calls `resetToSampleData` and reloads the page
    _Requirements: 8.6_

## Notes

- Tasks 1–5 have no inter-group dependencies and must all complete before contexts (task 6) are written.
- Feature tasks 9–13 can be implemented in parallel once the app shell (task 8) is ready.
- Task 14 is the final integration wave; all feature tasks must be complete first.
- The optional task 14.6 (`*`) can be deferred without blocking the demo.

---

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3", "1.4", "1.5", "1.6"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3", "2.4"] },
    { "id": 2, "tasks": ["3.1", "3.2", "3.3", "4.1", "4.2", "4.3", "5.1"] },
    { "id": 3, "tasks": ["3.4", "4.4", "5.2"] },
    { "id": 4, "tasks": ["6.1", "6.2", "6.3", "6.4"] },
    { "id": 5, "tasks": ["6.5", "7.1", "7.2", "7.3", "7.4", "7.5"] },
    { "id": 6, "tasks": ["8.1", "8.2", "8.3"] },
    { "id": 7, "tasks": ["9.1", "9.2", "10.1", "10.2", "10.3", "11.1", "11.2", "11.3", "12.1", "12.2", "12.3", "12.4", "13.1", "13.2"] },
    { "id": 8, "tasks": ["9.3", "10.4", "10.5", "11.4", "12.5", "13.3", "13.4"] },
    { "id": 9, "tasks": ["14.1", "14.2", "14.3", "14.4", "14.5", "14.6"] }
  ]
}
```
