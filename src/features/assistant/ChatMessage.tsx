import type { ChatMessage as ChatMessageType } from '../../types/chat'
import styles from './assistant.module.css'

interface ChatMessageProps {
  message: ChatMessageType
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

// Very basic bold rendering for assistant messages
function renderText(text: string) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/)
    return (
      <p key={i} className={styles.msgLine}>
        {parts.map((part, j) =>
          /^\*\*.*\*\*$/.test(part)
            ? <strong key={j}>{part.replace(/\*\*/g, '')}</strong>
            : part
        )}
      </p>
    )
  })
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div className={[styles.messageWrap, isUser ? styles.messageUser : styles.messageAssistant].join(' ')}>
      <div className={styles.messageAvatar}>
        {isUser ? '👤' : '🤖'}
      </div>
      <div className={styles.messageBubble}>
        <div className={styles.messageHeader}>
          <span className={styles.messageRole}>{isUser ? 'You' : 'Campus AI'}</span>
          <span className={styles.messageTime}>{formatTime(message.timestamp)}</span>
        </div>
        <div className={styles.messageText}>
          {isUser ? <p className={styles.msgLine}>{message.text}</p> : renderText(message.text)}
        </div>
      </div>
    </div>
  )
}
