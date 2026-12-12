import type { Task } from '../types/task'
import type { Note } from '../types/note'
import type { TimeBlock } from '../types/timetable'

/** Returns dates relative to today for realistic demo data. */
function relativeDate(offsetDays: number): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return d.toISOString().split('T')[0]
}

const now = new Date().toISOString()

export const SAMPLE_TASKS: Task[] = [
  {
    id: 'sample-task-1',
    title: 'Algorithm Analysis Problem Set',
    subject: 'Computer Science',
    dueDate: relativeDate(2),
    priority: 'High',
    status: 'pending',
    description: 'Complete problems 3.1 through 3.8 on Big O notation and sorting algorithms.',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'sample-task-2',
    title: 'Calculus Problem Set — Integration',
    subject: 'Mathematics',
    dueDate: relativeDate(1),
    priority: 'High',
    status: 'pending',
    description: 'Chapter 7 exercises: integration by parts and substitution methods.',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'sample-task-3',
    title: 'Physics Lab Report — Wave Optics',
    subject: 'Physics',
    dueDate: relativeDate(4),
    priority: 'Medium',
    status: 'pending',
    description: 'Write up the double-slit experiment results with error analysis.',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'sample-task-4',
    title: 'English Essay — Modernist Literature',
    subject: 'English',
    dueDate: relativeDate(7),
    priority: 'Medium',
    status: 'pending',
    description: 'Comparative essay on stream-of-consciousness in Woolf and Joyce. 2000 words.',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'sample-task-5',
    title: 'Database Design — ER Diagram',
    subject: 'Computer Science',
    dueDate: relativeDate(3),
    priority: 'High',
    status: 'pending',
    description: 'Design the entity-relationship diagram for the library management system project.',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'sample-task-6',
    title: 'Chemistry Quiz Preparation',
    subject: 'Chemistry',
    dueDate: relativeDate(5),
    priority: 'Low',
    status: 'pending',
    description: 'Review chapters 9–11: organic reaction mechanisms.',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'sample-task-7',
    title: 'History Reading — Cold War Chapter',
    subject: 'History',
    dueDate: relativeDate(10),
    priority: 'Low',
    status: 'pending',
    description: 'Read chapters 15–17 and prepare discussion notes.',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'sample-task-8',
    title: 'Software Engineering Project Report',
    subject: 'Computer Science',
    dueDate: relativeDate(-1),
    priority: 'Medium',
    status: 'pending',
    description: 'Sprint retrospective report — was due yesterday. Submit ASAP.',
    createdAt: now,
    updatedAt: now,
  },
]

export const SAMPLE_NOTES: Note[] = [
  {
    id: 'sample-note-1',
    title: 'Big O Notation Cheat Sheet',
    subject: 'Computer Science',
    body: `# Big O Notation Quick Reference

## Common Complexities (fastest to slowest)
- O(1)       — Constant: array access, hash map lookup
- O(log n)   — Logarithmic: binary search
- O(n)       — Linear: linear search, single loop
- O(n log n) — Linearithmic: merge sort, heap sort
- O(n²)      — Quadratic: bubble sort, nested loops
- O(2ⁿ)      — Exponential: recursive Fibonacci (naive)
- O(n!)      — Factorial: brute-force TSP

## Space Complexity Reminder
Always consider both time AND space. Merge sort is O(n log n) time
but O(n) space — iterative merge sort trades space for the same time.

## Rules of Thumb
1. Drop constants: O(2n) → O(n)
2. Drop lower-order terms: O(n² + n) → O(n²)
3. Different inputs = different variables: O(a + b), not O(2n)`,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'sample-note-2',
    title: 'Integration Formulas — Calculus II',
    subject: 'Mathematics',
    body: `# Key Integration Formulas

## Standard Integrals
∫ xⁿ dx = xⁿ⁺¹/(n+1) + C   (n ≠ -1)
∫ 1/x dx = ln|x| + C
∫ eˣ dx = eˣ + C
∫ sin(x) dx = -cos(x) + C
∫ cos(x) dx = sin(x) + C

## Integration by Parts
∫ u dv = uv - ∫ v du
Choose u using LIATE: Logarithmic, Inverse trig, Algebraic, Trig, Exponential

## Integration by Substitution
If the integrand contains f(g(x))·g'(x), let u = g(x)
Then du = g'(x) dx and the integral becomes ∫ f(u) du

## Partial Fractions
Used when integrating rational functions.
Factor the denominator, decompose into partial fractions, then integrate each term separately.`,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'sample-note-3',
    title: "Newton's Laws & Mechanics Summary",
    subject: 'Physics',
    body: `# Newton's Laws of Motion

## First Law (Inertia)
An object at rest stays at rest, and an object in motion stays in motion
at the same speed and direction, unless acted upon by an unbalanced force.

## Second Law (F = ma)
The acceleration of an object is directly proportional to the net force
acting on it and inversely proportional to its mass.
  → F = ma
  → a = F_net / m

## Third Law (Action-Reaction)
For every action, there is an equal and opposite reaction.

## Key Equations
- v = u + at
- s = ut + ½at²
- v² = u² + 2as
- F_friction = μN (where μ = coefficient of friction, N = normal force)

## Free Body Diagrams
1. Draw the object as a point
2. Draw ALL forces as arrows from the point
3. Label each force with its magnitude and direction
4. Resolve into x and y components
5. Apply ΣF = ma for each component`,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'sample-note-4',
    title: 'Essay Writing Structure Guide',
    subject: 'English',
    body: `# Academic Essay Structure

## Standard 5-Paragraph Structure
1. Introduction
2. Body Paragraph 1
3. Body Paragraph 2
4. Body Paragraph 3
5. Conclusion

## Introduction Formula
- Hook: striking quote, fact, or question
- Context: 2-3 sentences of background
- Thesis: one sentence making a specific, arguable claim

## Body Paragraph — PEEL Structure
P — Point: state the argument of this paragraph
E — Evidence: quote, statistic, or example
E — Explain: analyse why the evidence supports your point
L — Link: transition back to the thesis or forward to the next point

## Conclusion Formula
- Restate the thesis (in different words)
- Summarise the main arguments (don't introduce new ideas)
- Broader significance: why does this matter?

## Common Mistakes to Avoid
- Starting with "In this essay I will..."
- Using first person in formal academic writing (unless allowed)
- Overly long quotations without analysis
- Vague topic sentences that don't make an argument`,
    createdAt: now,
    updatedAt: now,
  },
]

export const SAMPLE_TIMETABLE: TimeBlock[] = [
  // Monday
  { id: 'sample-tb-1',  day: 'Mon', hour: 9,  subject: 'Computer Science', label: 'CS101 Lecture',       colour: '#6366f1' },
  { id: 'sample-tb-2',  day: 'Mon', hour: 11, subject: 'Mathematics',      label: 'Calculus Lecture',    colour: '#06b6d4' },
  { id: 'sample-tb-3',  day: 'Mon', hour: 14, subject: 'Computer Science', label: 'Self-Study: Algos',   colour: '#818cf8' },
  // Tuesday
  { id: 'sample-tb-4',  day: 'Tue', hour: 10, subject: 'Physics',          label: 'Physics Lecture',     colour: '#f59e0b' },
  { id: 'sample-tb-5',  day: 'Tue', hour: 13, subject: 'Mathematics',      label: 'Problem Set Work',    colour: '#06b6d4' },
  { id: 'sample-tb-6',  day: 'Tue', hour: 15, subject: 'English',          label: 'Essay Research',      colour: '#ec4899' },
  // Wednesday
  { id: 'sample-tb-7',  day: 'Wed', hour: 9,  subject: 'Computer Science', label: 'Database Lecture',    colour: '#6366f1' },
  { id: 'sample-tb-8',  day: 'Wed', hour: 11, subject: 'Chemistry',        label: 'Chemistry Lab',       colour: '#22c55e' },
  { id: 'sample-tb-9',  day: 'Wed', hour: 14, subject: 'Physics',          label: 'Lab Report Writing',  colour: '#f59e0b' },
  // Thursday
  { id: 'sample-tb-10', day: 'Thu', hour: 10, subject: 'Mathematics',      label: 'Calculus Tutorial',   colour: '#06b6d4' },
  { id: 'sample-tb-11', day: 'Thu', hour: 13, subject: 'English',          label: 'Essay Drafting',      colour: '#ec4899' },
  // Friday
  { id: 'sample-tb-12', day: 'Fri', hour: 9,  subject: 'Computer Science', label: 'SE Group Project',    colour: '#6366f1' },
]
