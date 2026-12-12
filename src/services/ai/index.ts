/**
 * Active AI provider implementation.
 *
 * To swap to a real AI provider (OpenAI, Gemini, Anthropic, etc.):
 * 1. Create a new service file implementing IAIProvider.
 * 2. Replace the import and instantiation below.
 * 3. The AIAssistant component requires no changes.
 */
import { MockAIService } from './MockAIService'
import type { IAIProvider } from './AIProviderAdapter'

const aiService: IAIProvider = new MockAIService()

export default aiService
export type { IAIProvider }
