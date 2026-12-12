import { describe, it, expect } from 'vitest'
import { taskReducer }     from '../contexts/TaskContext'
import { noteReducer }     from '../contexts/NoteContext'
import { timetableReducer } from '../contexts/TimetableContext'
import type { Task }       from '../types/task'
import type { Note }       from '../types/note'
import type { TimeBlock }  from '../types/timetable'

// ─── Helpers ────────────────────────────────────────────────
const makeTask = (overrides: Partial<Task> = {}): Task => ({
  id: 'task-1', title: 'Test Task', subject: 'CS', dueDate: '2025-12-31',
  priority: 'Medium', status: 'pending', createdAt: '2025-01-01', updatedAt: '2025-01-01',
  ...overrides,
})

const makeNote = (overrides: Partial<Note> = {}): Note => ({
  id: 'note-1', title: 'Test Note', body: 'Body text', subject: 'CS',
  createdAt: '2025-01-01', updatedAt: '2025-01-01', ...overrides,
})

const makeBlock = (overrides: Partial<TimeBlock> = {}): TimeBlock => ({
  id: 'block-1', day: 'Mon', hour: 9, subject: 'CS', label: 'Lecture', colour: '#6366f1',
  ...overrides,
})

// ─── Task reducer ───────────────────────────────────────────
describe('taskReducer', () => {
  it('LOAD_TASKS replaces state', () => {
    const tasks = [makeTask()]
    const result = taskReducer({ tasks: [] }, { type: 'LOAD_TASKS', payload: tasks })
    expect(result.tasks).toEqual(tasks)
  })

  it('ADD_TASK appends a new task with pending status', () => {
    const result = taskReducer({ tasks: [] }, {
      type: 'ADD_TASK',
      payload: { title: 'New', subject: 'Math', dueDate: '2025-12-01', priority: 'High' },
    })
    expect(result.tasks).toHaveLength(1)
    expect(result.tasks[0].status).toBe('pending')
    expect(result.tasks[0].title).toBe('New')
  })

  it('UPDATE_TASK changes the task title', () => {
    const task = makeTask()
    const result = taskReducer({ tasks: [task] }, {
      type: 'UPDATE_TASK',
      payload: { id: 'task-1', values: { title: 'Updated', subject: 'Math', dueDate: '2025-12-01', priority: 'Low' } },
    })
    expect(result.tasks[0].title).toBe('Updated')
  })

  it('UPDATE_TASK is a no-op for unknown id', () => {
    const task = makeTask()
    const result = taskReducer({ tasks: [task] }, {
      type: 'UPDATE_TASK',
      payload: { id: 'unknown', values: { title: 'X', subject: 'Y', dueDate: '2025-01-01', priority: 'Low' } },
    })
    expect(result.tasks[0].title).toBe('Test Task')
  })

  it('DELETE_TASK removes the task', () => {
    const result = taskReducer({ tasks: [makeTask()] }, { type: 'DELETE_TASK', payload: 'task-1' })
    expect(result.tasks).toHaveLength(0)
  })

  it('TOGGLE_COMPLETE flips pending → completed', () => {
    const result = taskReducer({ tasks: [makeTask()] }, { type: 'TOGGLE_COMPLETE', payload: 'task-1' })
    expect(result.tasks[0].status).toBe('completed')
  })

  it('TOGGLE_COMPLETE flips completed → pending', () => {
    const task = makeTask({ status: 'completed' })
    const result = taskReducer({ tasks: [task] }, { type: 'TOGGLE_COMPLETE', payload: 'task-1' })
    expect(result.tasks[0].status).toBe('pending')
  })
})

// ─── Note reducer ───────────────────────────────────────────
describe('noteReducer', () => {
  it('LOAD_NOTES replaces state', () => {
    const notes = [makeNote()]
    const result = noteReducer({ notes: [] }, { type: 'LOAD_NOTES', payload: notes })
    expect(result.notes).toEqual(notes)
  })

  it('ADD_NOTE prepends a new note', () => {
    const result = noteReducer({ notes: [makeNote()] }, {
      type: 'ADD_NOTE',
      payload: { title: 'New Note', body: 'Content', subject: 'Math' },
    })
    expect(result.notes).toHaveLength(2)
    expect(result.notes[0].title).toBe('New Note')
  })

  it('UPDATE_NOTE changes the note body', () => {
    const result = noteReducer({ notes: [makeNote()] }, {
      type: 'UPDATE_NOTE',
      payload: { id: 'note-1', values: { title: 'T', body: 'New body', subject: 'CS' } },
    })
    expect(result.notes[0].body).toBe('New body')
  })

  it('DELETE_NOTE removes the note', () => {
    const result = noteReducer({ notes: [makeNote()] }, { type: 'DELETE_NOTE', payload: 'note-1' })
    expect(result.notes).toHaveLength(0)
  })
})

// ─── Timetable reducer ──────────────────────────────────────
describe('timetableReducer', () => {
  it('LOAD_BLOCKS replaces state', () => {
    const blocks = [makeBlock()]
    const result = timetableReducer({ blocks: [] }, { type: 'LOAD_BLOCKS', payload: blocks })
    expect(result.blocks).toEqual(blocks)
  })

  it('ADD_BLOCK adds a new block', () => {
    const result = timetableReducer({ blocks: [] }, {
      type: 'ADD_BLOCK',
      payload: { day: 'Mon', hour: 9, values: { subject: 'CS', label: 'Lecture', colour: '#fff' } },
    })
    expect(result.blocks).toHaveLength(1)
    expect(result.blocks[0].day).toBe('Mon')
    expect(result.blocks[0].hour).toBe(9)
  })

  it('ADD_BLOCK does not duplicate same day+hour', () => {
    const existing = makeBlock()
    const result = timetableReducer({ blocks: [existing] }, {
      type: 'ADD_BLOCK',
      payload: { day: 'Mon', hour: 9, values: { subject: 'Math', label: 'Lecture', colour: '#000' } },
    })
    expect(result.blocks).toHaveLength(1)
  })

  it('UPDATE_BLOCK changes the subject', () => {
    const result = timetableReducer({ blocks: [makeBlock()] }, {
      type: 'UPDATE_BLOCK',
      payload: { id: 'block-1', values: { subject: 'Physics', label: 'Lab', colour: '#f00' } },
    })
    expect(result.blocks[0].subject).toBe('Physics')
  })

  it('DELETE_BLOCK removes the block', () => {
    const result = timetableReducer({ blocks: [makeBlock()] }, { type: 'DELETE_BLOCK', payload: 'block-1' })
    expect(result.blocks).toHaveLength(0)
  })

  it('CLEAR_WEEK empties all blocks', () => {
    const result = timetableReducer({ blocks: [makeBlock(), makeBlock({ id: 'b2', day: 'Tue' })] }, { type: 'CLEAR_WEEK' })
    expect(result.blocks).toHaveLength(0)
  })
})
