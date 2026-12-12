import type { IStorageAdapter } from './StorageAdapter'

/**
 * LocalStorageService — IStorageAdapter backed by window.localStorage.
 *
 * Handles QuotaExceededError and environments where localStorage is
 * unavailable (e.g. private-browsing mode in some browsers) by logging
 * a warning and operating as a no-op so the app continues to function.
 */
export class LocalStorageService implements IStorageAdapter {
  private available: boolean

  constructor() {
    this.available = this.checkAvailability()
  }

  private checkAvailability(): boolean {
    try {
      const testKey = '__cc_test__'
      window.localStorage.setItem(testKey, '1')
      window.localStorage.removeItem(testKey)
      return true
    } catch {
      console.warn(
        '[CampusCompanion] localStorage is unavailable. ' +
        'Data will not persist across page refreshes.'
      )
      return false
    }
  }

  get<T>(key: string): T | null {
    if (!this.available) return null
    try {
      const raw = window.localStorage.getItem(key)
      if (raw === null) return null
      return JSON.parse(raw) as T
    } catch (err) {
      console.error(`[CampusCompanion] Failed to read "${key}" from storage:`, err)
      return null
    }
  }

  set<T>(key: string, value: T): void {
    if (!this.available) return
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (err) {
      if (err instanceof DOMException && err.name === 'QuotaExceededError') {
        console.warn('[CampusCompanion] localStorage quota exceeded. Data was not saved.')
      } else {
        console.error(`[CampusCompanion] Failed to write "${key}" to storage:`, err)
      }
    }
  }

  remove(key: string): void {
    if (!this.available) return
    try {
      window.localStorage.removeItem(key)
    } catch (err) {
      console.error(`[CampusCompanion] Failed to remove "${key}" from storage:`, err)
    }
  }

  clear(): void {
    if (!this.available) return
    try {
      window.localStorage.clear()
    } catch (err) {
      console.error('[CampusCompanion] Failed to clear storage:', err)
    }
  }
}
