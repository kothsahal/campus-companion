/**
 * IStorageAdapter — interface for the persistence layer.
 *
 * Swap the concrete implementation in `./index.ts` to migrate from
 * localStorage to any cloud backend (e.g. AWS API Gateway + DynamoDB)
 * without changing any feature component.
 */
export interface IStorageAdapter {
  get<T>(key: string): T | null
  set<T>(key: string, value: T): void
  remove(key: string): void
  clear(): void
}

/** All storage keys used by Campus Companion. */
export const STORAGE_KEYS = {
  TASKS:     'cc_tasks',
  NOTES:     'cc_notes',
  TIMETABLE: 'cc_timetable',
  THEME:     'cc_theme',
  SEEDED:    'cc_seeded',
} as const
