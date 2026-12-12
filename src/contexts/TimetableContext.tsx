import { createContext, useContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { TimeBlock, BlockFormValues, DayOfWeek } from '../types/timetable'
import storageService, { STORAGE_KEYS } from '../services/storage'

interface TimetableState { blocks: TimeBlock[] }

type TimetableAction =
  | { type: 'ADD_BLOCK';    payload: { day: DayOfWeek; hour: number; values: BlockFormValues } }
  | { type: 'UPDATE_BLOCK'; payload: { id: string; values: BlockFormValues } }
  | { type: 'DELETE_BLOCK'; payload: string }
  | { type: 'CLEAR_WEEK' }
  | { type: 'LOAD_BLOCKS';  payload: TimeBlock[] }

function timetableReducer(state: TimetableState, action: TimetableAction): TimetableState {
  switch (action.type) {
    case 'LOAD_BLOCKS':
      return { blocks: action.payload }

    case 'ADD_BLOCK': {
      const { day, hour, values } = action.payload
      // Prevent duplicates for same day+hour
      const existing = state.blocks.find(b => b.day === day && b.hour === hour)
      if (existing) return state
      const newBlock: TimeBlock = { id: uuidv4(), day, hour, ...values }
      return { blocks: [...state.blocks, newBlock] }
    }

    case 'UPDATE_BLOCK':
      return {
        blocks: state.blocks.map(b =>
          b.id === action.payload.id
            ? { ...b, ...action.payload.values }
            : b
        ),
      }

    case 'DELETE_BLOCK':
      return { blocks: state.blocks.filter(b => b.id !== action.payload) }

    case 'CLEAR_WEEK':
      return { blocks: [] }

    default:
      return state
  }
}

interface TimetableContextValue {
  blocks: TimeBlock[]
  addBlock:    (day: DayOfWeek, hour: number, values: BlockFormValues) => void
  updateBlock: (id: string, values: BlockFormValues) => void
  deleteBlock: (id: string) => void
  clearWeek:   () => void
}

const TimetableContext = createContext<TimetableContextValue | null>(null)

export function TimetableProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(timetableReducer, { blocks: [] })

  useEffect(() => {
    const stored = storageService.get<TimeBlock[]>(STORAGE_KEYS.TIMETABLE)
    if (stored && Array.isArray(stored)) {
      dispatch({ type: 'LOAD_BLOCKS', payload: stored })
    }
  }, [])

  useEffect(() => {
    storageService.set(STORAGE_KEYS.TIMETABLE, state.blocks)
  }, [state.blocks])

  const value: TimetableContextValue = {
    blocks: state.blocks,
    addBlock:    (day, hour, values) => dispatch({ type: 'ADD_BLOCK',    payload: { day, hour, values } }),
    updateBlock: (id, values) => dispatch({ type: 'UPDATE_BLOCK', payload: { id, values } }),
    deleteBlock: (id) => dispatch({ type: 'DELETE_BLOCK', payload: id }),
    clearWeek:   () => dispatch({ type: 'CLEAR_WEEK' }),
  }

  return <TimetableContext.Provider value={value}>{children}</TimetableContext.Provider>
}

export function useTimetableContext(): TimetableContextValue {
  const ctx = useContext(TimetableContext)
  if (!ctx) throw new Error('useTimetableContext must be used within TimetableProvider')
  return ctx
}

export { timetableReducer }
export type { TimetableState, TimetableAction }
