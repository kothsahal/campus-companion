import styles from './assistant.module.css'

const STARTER_PROMPTS = [
  'How can I study more effectively?',
  'Give me tips for managing assignment deadlines.',
  'How do I improve my essay writing skills?',
  'What are good strategies for exam revision?',
  'How can I manage stress during exam season?',
  'Explain Big O notation simply.',
]

interface PromptChipsProps {
  onSelect: (prompt: string) => void
}

export function PromptChips({ onSelect }: PromptChipsProps) {
  return (
    <div className={styles.chipsSection}>
      <p className={styles.chipsLabel}>Suggested questions</p>
      <div className={styles.chips}>
        {STARTER_PROMPTS.map(prompt => (
          <button
            key={prompt}
            className={styles.chip}
            onClick={() => onSelect(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  )
}
