import { useEffect } from 'react'
import storageService, { STORAGE_KEYS } from '../services/storage'
import { SAMPLE_TASKS, SAMPLE_NOTES, SAMPLE_TIMETABLE } from '../data/sampleData'

/**
 * Seeds sample data into localStorage on the very first app load.
 * Checks the `cc_seeded` flag — if true, the hook is a no-op.
 * Call this hook once at the top of App.tsx before contexts read storage.
 */
export function useLocalStorageSeed(): void {
  useEffect(() => {
    const alreadySeeded = storageService.get<boolean>(STORAGE_KEYS.SEEDED)
    if (alreadySeeded) return

    storageService.set(STORAGE_KEYS.TASKS, SAMPLE_TASKS)
    storageService.set(STORAGE_KEYS.NOTES, SAMPLE_NOTES)
    storageService.set(STORAGE_KEYS.TIMETABLE, SAMPLE_TIMETABLE)
    storageService.set(STORAGE_KEYS.SEEDED, true)
  }, [])
}

/**
 * Resets all data back to sample data and reloads the page.
 * Intended for hackathon demonstration use — wired to a hidden reset button.
 */
export function resetToSampleData(): void {
  storageService.set(STORAGE_KEYS.TASKS, SAMPLE_TASKS)
  storageService.set(STORAGE_KEYS.NOTES, SAMPLE_NOTES)
  storageService.set(STORAGE_KEYS.TIMETABLE, SAMPLE_TIMETABLE)
  storageService.set(STORAGE_KEYS.SEEDED, true)
  storageService.remove(STORAGE_KEYS.THEME)
  window.location.reload()
}
