import type { TimeBlock as TimeBlockType } from '../../types/timetable'
import styles from './timetable.module.css'

interface TimeBlockProps {
  block: TimeBlockType
  onClick: (block: TimeBlockType) => void
}

export function TimeBlock({ block, onClick }: TimeBlockProps) {
  return (
    <button
      className={styles.timeBlock}
      style={{
        background: `${block.colour}22`,
        borderLeft: `3px solid ${block.colour}`,
        color: block.colour,
      }}
      onClick={() => onClick(block)}
      title={`${block.subject} — ${block.label}`}
    >
      <span className={styles.blockSubject}>{block.subject}</span>
      {block.label !== block.subject && (
        <span className={styles.blockLabel}>{block.label}</span>
      )}
    </button>
  )
}
