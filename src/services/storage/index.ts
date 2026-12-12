/**
 * Active storage implementation.
 *
 * To swap to a cloud backend, replace the import and instantiation here.
 * All feature components and contexts depend only on IStorageAdapter.
 */
import { LocalStorageService } from './LocalStorageService'
import type { IStorageAdapter } from './StorageAdapter'

const storageService: IStorageAdapter = new LocalStorageService()

export default storageService
export type { IStorageAdapter }
export { STORAGE_KEYS } from './StorageAdapter'
