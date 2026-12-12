import type { ChatMessage } from '../../types/chat'

/**
 * IAIProvider — interface for the AI backend.
 *
 * To swap from MockAIService to a real provider (OpenAI, Gemini, etc.),
 * implement this interface in a new file and update `./index.ts`.
 * The AIAssistant feature component never imports a concrete class.
 */
export interface IAIProvider {
  /**
   * Send a user message and receive a response string.
   * @param userText  The student's latest message.
   * @param history   Previous messages for context (oldest first).
   */
  sendMessage(userText: string, history: ChatMessage[]): Promise<string>
}
