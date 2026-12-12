import { createContext, useContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Note, NoteFormValues } from '../types/note'
import storageService, { STORAGE_KEYS } from '../services/storage'

interface NoteState { notes: Note[] }

type NoteAction =
  | { type: 'ADD_NOTE';    payload: NoteFormValues }
  | { type: 'UPDATE_NOTE'; payload: { id: string; values: NoteFormValues } }
  | { type: 'DELETE_NOTE'; payload: string }
  | { type: 'LOAD_NOTES';  payload: Note[] }

function noteReducer(state: NoteState, action: NoteAction): NoteState {
  const now = new Date().toISOString()
  switch (action.type) {
    case 'LOAD_NOTES':
      return { notes: action.payload }

    case 'ADD_NOTE': {
      const newNote: Note = {
        id: uuidv4(),
        ...action.payload,
        createdAt: now,
        updatedAt: now,
      }
      return { notes: [newNote, ...state.notes] }
    }

    case 'UPDATE_NOTE':
      return {
        notes: state.notes.map(n =>
          n.id === action.payload.id
            ? { ...n, ...action.payload.values, updatedAt: now }
            : n
        ),
      }

    case 'DELETE_NOTE':
      return { notes: state.notes.filter(n => n.id !== action.payload) }

    default:
      return state
  }
}

interface NoteContextValue {
  notes: Note[]
  addNote:    (values: NoteFormValues) => void
  updateNote: (id: string, values: NoteFormValues) => void
  deleteNote: (id: string) => void
}

const NoteContext = createContext<NoteContextValue | null>(null)

export function NoteProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(noteReducer, { notes: [] })

  useEffect(() => {
    const stored = storageService.get<Note[]>(STORAGE_KEYS.NOTES)
    if (stored && Array.isArray(stored)) {
      dispatch({ type: 'LOAD_NOTES', payload: stored })
    }
  }, [])

  useEffect(() => {
    storageService.set(STORAGE_KEYS.NOTES, state.notes)
  }, [state.notes])

  const value: NoteContextValue = {
    notes: state.notes,
    addNote:    (values) => dispatch({ type: 'ADD_NOTE',    payload: values }),
    updateNote: (id, values) => dispatch({ type: 'UPDATE_NOTE', payload: { id, values } }),
    deleteNote: (id) => dispatch({ type: 'DELETE_NOTE', payload: id }),
  }

  return <NoteContext.Provider value={value}>{children}</NoteContext.Provider>
}

export function useNoteContext(): NoteContextValue {
  const ctx = useContext(NoteContext)
  if (!ctx) throw new Error('useNoteContext must be used within NoteProvider')
  return ctx
}

export { noteReducer }
export type { NoteState, NoteAction }
