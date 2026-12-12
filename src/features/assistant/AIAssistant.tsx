import { useState, useRef, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { ChatMessage as ChatMessageType } from '../../types/chat'
import aiService from '../../services/ai'
import { Button } from '../../components/Button'
import { ChatMessage } from './ChatMessage'
import { PromptChips } from './PromptChips'
import styles from './assistant.module.css'

export function AIAssistant() {
  const [messages,  setMessages]  = useState<ChatMessageType[]>([])
  const [input,     setInput]     = useState('')
  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState<string | null>(null)
  const threadRef   = useRef<HTMLDivElement>(null)
  const inputRef    = useRef<HTMLTextAreaElement>(null)

  // Auto-scroll on new message
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight
    }
  }, [messages, loading])

  const sendMessage = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || loading) return

    const userMsg: ChatMessageType = {
      id: uuidv4(), role: 'user', text: trimmed, timestamp: new Date().toISOString(),
    }

    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)
    setError(null)

    try {
      const responseText = await aiService.sendMessage(trimmed, messages)
      const assistantMsg: ChatMessageType = {
        id: uuidv4(), role: 'assistant', text: responseText, timestamp: new Date().toISOString(),
      }
      setMessages(prev => [...prev, assistantMsg])
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  const handlePromptChip = (prompt: string) => {
    setInput(prompt)
    inputRef.current?.focus()
  }

  const clearChat = () => {
    setMessages([])
    setError(null)
  }

  return (
    <div className={styles.assistant}>
      {/* Header */}
      <div className={styles.assistantHeader}>
        <div>
          <h1 className="page-title">AI Campus Assistant</h1>
          <p className="page-subtitle">Ask anything about your studies, campus life, or academic topics.</p>
        </div>
        {messages.length > 0 && (
          <Button variant="ghost" size="small" onClick={clearChat}>Clear chat</Button>
        )}
      </div>

      {/* Chat area */}
      <div className={styles.chatContainer}>
        {/* Thread */}
        <div className={styles.thread} ref={threadRef}>
          {messages.length === 0 && !loading ? (
            <div className={styles.welcomeScreen}>
              <div className={styles.welcomeIcon}>🤖</div>
              <h2 className={styles.welcomeTitle}>Hi! I'm your Campus AI</h2>
              <p className={styles.welcomeSubtitle}>
                I can help with study techniques, assignment strategies, subject explanations,
                time management, and all things campus life.
              </p>
              <PromptChips onSelect={handlePromptChip} />
            </div>
          ) : (
            <>
              {messages.map(msg => (
                <ChatMessage key={msg.id} message={msg} />
              ))}

              {loading && (
                <div className={styles.typingIndicator}>
                  <div className={styles.messageAvatar}>🤖</div>
                  <div className={styles.typingBubble}>
                    <span /><span /><span />
                  </div>
                </div>
              )}

              {error && (
                <div className={styles.errorMsg}>
                  ⚠️ {error}
                </div>
              )}
            </>
          )}
        </div>

        {/* Input area */}
        <div className={styles.inputArea}>
          {messages.length > 0 && !loading && (
            <div className={styles.inlineChips}>
              {['Study tips', 'Time management', 'Exam revision', 'Stress relief'].map(p => (
                <button key={p} className={styles.inlineChip} onClick={() => sendMessage(p)}>{p}</button>
              ))}
            </div>
          )}
          <div className={styles.inputRow}>
            <textarea
              ref={inputRef}
              className={styles.chatInput}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything… (Enter to send, Shift+Enter for new line)"
              disabled={loading}
              rows={2}
              aria-label="Chat input"
            />
            <Button
              variant="primary"
              size="medium"
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || loading}
              loading={loading}
            >
              Send
            </Button>
          </div>
          <p className={styles.inputHint}>This AI uses simulated responses. No external API key needed.</p>
        </div>
      </div>
    </div>
  )
}
