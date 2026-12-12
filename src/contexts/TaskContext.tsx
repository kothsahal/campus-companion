import { createContext, useContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Task, TaskFormValues } from '../types/task'
import storageService, { STORAGE_KEYS } from '../services/storage'

interface TaskState { tasks: Task[] }

type TaskAction =
  | { type: 'ADD_TASK';       payload: TaskFormValues }
  | { type: 'UPDATE_TASK';    payload: { id: string; values: TaskFormValues } }
  | { type: 'DELETE_TASK';    payload: string }
  | { type: 'TOGGLE_COMPLETE'; payload: string }
  | { type: 'LOAD_TASKS';     payload: Task[] }

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  const now = new Date().toISOString()
  switch (action.type) {
    case 'LOAD_TASKS':
      return { tasks: action.payload }

    case 'ADD_TASK': {
      const newTask: Task = {
        id: uuidv4(),
        ...action.payload,
        status: 'pending',
        createdAt: now,
        updatedAt: now,
      }
      return { tasks: [...state.tasks, newTask] }
    }

    case 'UPDATE_TASK':
      return {
        tasks: state.tasks.map(t =>
          t.id === action.payload.id
            ? { ...t, ...action.payload.values, updatedAt: now }
            : t
        ),
      }

    case 'DELETE_TASK':
      return { tasks: state.tasks.filter(t => t.id !== action.payload) }

    case 'TOGGLE_COMPLETE':
      return {
        tasks: state.tasks.map(t =>
          t.id === action.payload
            ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed', updatedAt: now }
            : t
        ),
      }

    default:
      return state
  }
}

interface TaskContextValue {
  tasks: Task[]
  addTask: (values: TaskFormValues) => void
  updateTask: (id: string, values: TaskFormValues) => void
  deleteTask: (id: string) => void
  toggleComplete: (id: string) => void
}

const TaskContext = createContext<TaskContextValue | null>(null)

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, { tasks: [] })

  // Load from storage on mount
  useEffect(() => {
    const stored = storageService.get<Task[]>(STORAGE_KEYS.TASKS)
    if (stored && Array.isArray(stored)) {
      dispatch({ type: 'LOAD_TASKS', payload: stored })
    }
  }, [])

  // Persist on every change
  useEffect(() => {
    storageService.set(STORAGE_KEYS.TASKS, state.tasks)
  }, [state.tasks])

  const value: TaskContextValue = {
    tasks: state.tasks,
    addTask:        (values) => dispatch({ type: 'ADD_TASK',       payload: values }),
    updateTask:     (id, values) => dispatch({ type: 'UPDATE_TASK',    payload: { id, values } }),
    deleteTask:     (id) => dispatch({ type: 'DELETE_TASK',    payload: id }),
    toggleComplete: (id) => dispatch({ type: 'TOGGLE_COMPLETE', payload: id }),
  }

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

export function useTaskContext(): TaskContextValue {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider')
  return ctx
}

// Export reducer for unit tests
export { taskReducer }
export type { TaskState, TaskAction }
