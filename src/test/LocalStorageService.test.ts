import { describe, it, expect, beforeEach } from 'vitest'
import { LocalStorageService } from '../services/storage/LocalStorageService'

describe('LocalStorageService', () => {
  let service: LocalStorageService

  beforeEach(() => {
    localStorage.clear()
    service = new LocalStorageService()
  })

  it('stores and retrieves a value', () => {
    service.set('key1', { name: 'Alice', age: 20 })
    expect(service.get('key1')).toEqual({ name: 'Alice', age: 20 })
  })

  it('returns null for a missing key', () => {
    expect(service.get('nonexistent')).toBeNull()
  })

  it('stores an array', () => {
    service.set('arr', [1, 2, 3])
    expect(service.get<number[]>('arr')).toEqual([1, 2, 3])
  })

  it('overwrites an existing key', () => {
    service.set('key', 'first')
    service.set('key', 'second')
    expect(service.get<string>('key')).toBe('second')
  })

  it('removes a key', () => {
    service.set('toRemove', 42)
    service.remove('toRemove')
    expect(service.get('toRemove')).toBeNull()
  })

  it('clears all keys', () => {
    service.set('a', 1)
    service.set('b', 2)
    service.clear()
    expect(service.get('a')).toBeNull()
    expect(service.get('b')).toBeNull()
  })

  it('handles storing primitive boolean', () => {
    service.set('flag', true)
    expect(service.get<boolean>('flag')).toBe(true)
  })
})
