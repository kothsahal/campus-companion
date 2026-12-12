import { describe, it, expect } from 'vitest'
import { MockAIService } from '../services/ai/MockAIService'

describe('MockAIService', () => {
  const service = new MockAIService()

  it('returns a string response', async () => {
    const result = await service.sendMessage('hello', [])
    expect(typeof result).toBe('string')
    expect(result.length).toBeGreaterThan(10)
  })

  it('responds to study tip keyword', async () => {
    const result = await service.sendMessage('give me a study tip', [])
    expect(result.length).toBeGreaterThan(20)
  })

  it('responds to assignment keyword', async () => {
    const result = await service.sendMessage('I have an assignment due tomorrow', [])
    expect(result.length).toBeGreaterThan(20)
  })

  it('responds to exam keyword', async () => {
    const result = await service.sendMessage('how do I prepare for my exam?', [])
    expect(result.length).toBeGreaterThan(20)
  })

  it('responds to unrecognised input with a fallback', async () => {
    const result = await service.sendMessage('xkcd42randomgarbage', [])
    expect(typeof result).toBe('string')
    expect(result.length).toBeGreaterThan(10)
  })

  it('resolves within 2500ms', async () => {
    const start  = Date.now()
    await service.sendMessage('hello', [])
    const elapsed = Date.now() - start
    expect(elapsed).toBeLessThan(2500)
  })
}, { timeout: 10000 })
