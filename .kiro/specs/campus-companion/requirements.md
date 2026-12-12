# Requirements Document

## Introduction

Campus Companion is an AI-powered web application designed to help college students manage their academic life in one place. The application targets students attending a hackathon demonstration and everyday campus users who need a lightweight, beginner-friendly tool to track assignments, plan study schedules, organise notes, and get instant answers to campus-related questions through an AI assistant. The goal is a clean, modern, and fully responsive single-page application that runs in a browser with no installation required.

## Glossary

| Term | Definition |
|---|---|
| **Campus Companion** | The web application described in this document |
| **Student** | Any user who accesses and uses Campus Companion |
| **Dashboard** | The home view that surfaces a summary of upcoming tasks and key metrics |
| **Task** | An assignment, homework item, or deadline the student creates and tracks |
| **Assignment Tracker** | The module for creating, viewing, editing, and completing tasks |
| **Timetable Planner** | The module for scheduling weekly study sessions and class slots |
| **Notes Section** | The module for creating, organising, and searching academic notes and resources |
| **AI Assistant** | The in-app chatbot that answers student questions using an AI language model |
| **Sidebar** | The fixed left-side navigation panel linking to each module |
| **Priority** | A label (High / Medium / Low) the student assigns to a task |
| **Due Date** | The calendar date and optional time by which a task must be completed |
| **Subject** | An academic course or category the student associates with tasks or notes |
| **Mock AI Service** | A client-side service that simulates AI responses without calling an external API |
| **AI Provider Adapter** | An interface that abstracts the AI service so the Mock AI Service and a real provider can be swapped without changing the rest of the application |
| **Storage Adapter** | An interface that abstracts the persistence layer so localStorage and future cloud services (e.g. AWS DynamoDB) can be swapped without changing feature components |
| **Sample Data** | Pre-seeded realistic tasks, notes, and timetable blocks loaded on first run to demonstrate all features during a hackathon |

---

## Requirements

### Requirement 1: Student Dashboard

**User Story:** As a student, I want a dashboard home screen that shows me a quick summary of my upcoming tasks and deadlines, so I can see at a glance what needs attention today.

#### Acceptance Criteria

1.1 THE Campus Companion SHALL display a Dashboard view as the default landing screen when the application loads.

1.2 WHEN the student navigates to the Dashboard, THE Campus Companion SHALL show a count of tasks due within the next 7 days.

1.3 WHEN the student navigates to the Dashboard, THE Campus Companion SHALL display a list of the next 5 upcoming tasks sorted by due date in ascending order.

1.4 WHEN a task is overdue (due date is before the current date and the task is not marked complete), THE Campus Companion SHALL visually distinguish that task from non-overdue tasks using a colour indicator.

1.5 WHEN the student navigates to the Dashboard, THE Campus Companion SHALL show a motivational greeting that includes the current date.

1.6 THE Campus Companion SHALL show a quick-action button on the Dashboard that navigates the student directly to the Assignment Tracker to add a new task.

1.7 WHEN there are no upcoming tasks, THE Campus Companion SHALL display an empty-state message encouraging the student to add their first task.

---

### Requirement 2: Assignment and Homework Tracker

**User Story:** As a student, I want to create, view, edit, complete, and delete assignments and homework items with due dates and priorities, so I can stay on top of all my academic work.

#### Acceptance Criteria

2.1 THE Campus Companion SHALL provide an Assignment Tracker view accessible from the Sidebar.

2.2 WHEN the student submits a new task form with a title, subject, due date, and priority, THE Campus Companion SHALL save the task and display it in the task list immediately.

2.3 IF the student submits a new task form without a title or without a due date, THEN THE Campus Companion SHALL display an inline validation error and SHALL NOT save the task.

2.4 WHEN the student marks a task as complete, THE Campus Companion SHALL visually indicate the completed state (e.g., strikethrough text and a checkmark) and move it to a separate completed section.

2.5 WHEN the student clicks an edit action on a task, THE Campus Companion SHALL open an editable form pre-populated with the task's existing values.

2.6 WHEN the student submits valid edits to a task, THE Campus Companion SHALL update the task in the list and persist the change.

2.7 WHEN the student deletes a task, THE Campus Companion SHALL remove it from the list after requesting confirmation.

2.8 THE Campus Companion SHALL allow the student to filter the task list by subject, priority, or completion status.

2.9 THE Campus Companion SHALL display each task card with its title, subject, due date, priority badge, and completion status.

2.10 WHERE the student's browser supports localStorage, THE Campus Companion SHALL persist all tasks across page refreshes.

---

### Requirement 3: Study Timetable Planner

**User Story:** As a student, I want to build a weekly study timetable with time blocks for my classes and self-study sessions, so I can plan my time effectively each week.

#### Acceptance Criteria

3.1 THE Campus Companion SHALL provide a Timetable Planner view accessible from the Sidebar.

3.2 THE Campus Companion SHALL display a 7-column weekly grid (Monday through Sunday) with configurable time slots from 07:00 to 22:00 in 1-hour increments.

3.3 WHEN the student clicks an empty time slot, THE Campus Companion SHALL open a form to add a study block with a subject name, label, and optional colour.

3.4 WHEN the student submits the study block form with at least a subject name, THE Campus Companion SHALL render the block in the selected time slot with the chosen colour and label.

3.5 IF the student submits the study block form without a subject name, THEN THE Campus Companion SHALL display a validation error and SHALL NOT save the block.

3.6 WHEN the student clicks an existing study block, THE Campus Companion SHALL allow the student to edit or delete that block.

3.7 WHERE the student's browser supports localStorage, THE Campus Companion SHALL persist all timetable blocks across page refreshes.

3.8 THE Campus Companion SHALL provide a "Clear Week" action that removes all blocks after the student confirms the action.

---

### Requirement 4: Notes and Academic Resources Section

**User Story:** As a student, I want to create, organise, and search through notes and academic resources, so I can quickly find information I need for studying.

#### Acceptance Criteria

4.1 THE Campus Companion SHALL provide a Notes view accessible from the Sidebar.

4.2 WHEN the student creates a new note with a title and body text, THE Campus Companion SHALL save and display the note in the notes list immediately.

4.3 IF the student attempts to save a note without a title or without body text, THEN THE Campus Companion SHALL display a validation error and SHALL NOT save the note.

4.4 THE Campus Companion SHALL allow the student to associate each note with a subject tag.

4.5 WHEN the student types in the notes search bar, THE Campus Companion SHALL filter the displayed notes list in real time to show only notes whose title or body text contains the search string.

4.6 WHEN the student clicks on a note in the list, THE Campus Companion SHALL display the full note content in a readable view.

4.7 WHEN the student deletes a note, THE Campus Companion SHALL remove it after requesting confirmation.

4.8 THE Campus Companion SHALL allow the student to edit an existing note's title, body, and subject tag.

4.9 WHERE the student's browser supports localStorage, THE Campus Companion SHALL persist all notes across page refreshes.

---

### Requirement 5: AI-Powered Campus Assistant

**User Story:** As a student, I want to ask an AI assistant questions about my studies, campus life, and academic topics, so I can get quick and helpful answers without leaving the application.

#### Acceptance Criteria

5.1 THE Campus Companion SHALL provide an AI Assistant view accessible from the Sidebar.

5.2 WHEN the student types a question and submits it, THE Campus Companion SHALL route the message through the AI Provider Adapter and display the response in a conversation thread.

5.3 THE Campus Companion SHALL ship with a Mock AI Service as the default AI Provider Adapter implementation that returns contextually relevant simulated responses without requiring any external API key or network connection.

5.4 THE Campus Companion SHALL implement the AI Provider Adapter as an interface so a real AI provider (e.g. OpenAI, Google Gemini) can replace the Mock AI Service by swapping a single module with no changes to the UI.

5.5 WHILE the AI Assistant is waiting for a response, THE Campus Companion SHALL display a loading indicator and SHALL disable the input field.

5.6 IF the AI Provider Adapter returns an error, THEN THE Campus Companion SHALL display a user-friendly error message and SHALL re-enable the input field without losing the student's question.

5.7 THE Campus Companion SHALL display the conversation as a chat thread with student messages and assistant responses visually differentiated.

5.8 THE Campus Companion SHALL provide a "Clear Chat" action that removes the current conversation from the view.

5.9 THE Campus Companion SHALL provide suggested starter questions or prompt chips to guide students who are unsure what to ask.

5.10 WHERE the AI API key is not configured, THE Campus Companion SHALL display a helpful configuration message instead of an error.

---

### Requirement 6: Navigation and User Interface

**User Story:** As a student, I want a clean, modern, and intuitive interface with a sidebar for navigation, so I can move between modules quickly and comfortably on any device.

#### Acceptance Criteria

6.1 THE Campus Companion SHALL render a persistent Sidebar on the left side of the screen containing navigation links to: Dashboard, Assignment Tracker, Timetable Planner, Notes, and AI Assistant.

6.2 WHEN the student clicks a Sidebar navigation link, THE Campus Companion SHALL update the main content area to show the selected view without a full page reload.

6.3 THE Campus Companion SHALL visually highlight the currently active Sidebar link.

6.4 THE Campus Companion SHALL be fully responsive and SHALL adapt its layout for screens narrower than 768 px by collapsing the Sidebar into a top navigation bar or a hamburger-menu drawer.

6.5 THE Campus Companion SHALL apply a consistent design system including a primary colour palette, typography scale, and spacing tokens throughout all views.

6.6 THE Campus Companion SHALL support a light and dark colour mode, with the student's preference persisted in localStorage.

6.7 WHEN the application loads for the first time, THE Campus Companion SHALL apply the user's operating-system colour-scheme preference as the default theme.

6.8 THE Campus Companion SHALL display contextual empty-state illustrations or messages in every view when no data exists.

6.9 THE Campus Companion SHALL show loading states for any asynchronous operations lasting longer than 300 ms.

### Requirement 7: Technology Stack and Architecture

**User Story:** As a developer, I want the application built on a clean, modular architecture using React, Vite, and TypeScript, so the codebase is maintainable and can be extended with real backend services after the hackathon.

#### Acceptance Criteria

7.1 THE Campus Companion SHALL be implemented as a React single-page application bootstrapped with Vite and written in TypeScript with strict mode enabled.

7.2 THE Campus Companion SHALL use CSS Modules or a utility-first CSS framework for styling, with no dependency on paid UI component libraries.

7.3 THE Campus Companion SHALL implement a Storage Adapter interface so the localStorage implementation can be replaced with an AWS service (e.g. DynamoDB via API Gateway) by swapping a single module.

7.4 THE Campus Companion SHALL co-locate each feature's components, hooks, and types in a dedicated folder under `src/features/` to keep modules self-contained.

7.5 THE Campus Companion SHALL centralise all localStorage keys and Storage Adapter calls in a `src/services/storage/` directory, keeping storage logic out of React components.

7.6 THE Campus Companion SHALL define all shared TypeScript interfaces and types in a `src/types/` directory.

7.7 THE Campus Companion SHALL run with no console errors or TypeScript compilation errors in production build mode.

---

### Requirement 8: Sample Data and Demonstration Readiness

**User Story:** As a hackathon demonstrator, I want the application pre-loaded with realistic sample data, so judges and visitors can immediately experience all features without manual data entry.

#### Acceptance Criteria

8.1 WHEN the application loads for the first time (no data in localStorage), THE Campus Companion SHALL seed realistic sample data including at least 5 tasks, 3 notes, and a populated weekly timetable.

8.2 THE Campus Companion SHALL include sample tasks that represent a mix of priorities (High, Medium, Low), subjects (e.g. Mathematics, Computer Science, Physics), and due dates spanning the past, present, and near future to exercise overdue and upcoming indicators.

8.3 THE Campus Companion SHALL include sample notes with varied content representative of student academic notes, each tagged with a subject.

8.4 THE Campus Companion SHALL include sample timetable blocks covering at least 3 days of the week with realistic class and study session labels.

8.5 WHEN the student has interacted with the application and localStorage contains data, THE Campus Companion SHALL NOT overwrite existing data with sample data on subsequent loads.

8.6 THE Campus Companion SHALL provide a "Reset to Sample Data" developer utility (accessible but not prominently displayed) that re-seeds all sample data and clears existing data.
