import type { Note } from '../../types/note'
import { Badge, subjectColorIndex } from '../../components/Badge'
import styles from './notes.module.css'

interface NoteCardProps {
  note: Note
  isSelected: boolean
  onClick: (note: Note) => void
}

export function NoteCard({ note, isSelected, onClick }: NoteCardProps) {
  const preview = note.body.replace(/#+\s*/g, '').slice(0, 100)
  const colorIdx = subjectColorIndex(note.subject)

  return (
    <button
      className={[styles.noteCard, isSelected ? styles.noteCardSelected : ''].filter(Boolean).join(' ')}
      onClick={() => onClick(note)}
      aria-pressed={isSelected}
    >
      <div className={styles.noteCardTop}>
        <span className={styles.noteCardTitle}>{note.title}</span>
        <Badge label={note.subject} variant="subject" colorIndex={colorIdx} />
      </div>
      <p className={styles.noteCardPreview}>{preview}{note.body.length > 100 ? '…' : ''}</p>
      <span className={styles.noteCardDate}>
        {new Date(note.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
      </span>
    </button>
  )
}
