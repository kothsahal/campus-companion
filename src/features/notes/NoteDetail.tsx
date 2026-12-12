import type { Note } from '../../types/note'
import { Badge, subjectColorIndex } from '../../components/Badge'
import { Button } from '../../components/Button'
import styles from './notes.module.css'

interface NoteDetailProps {
  note: Note
  onEdit:   (note: Note) => void
  onDelete: (id: string) => void
}

export function NoteDetail({ note, onEdit, onDelete }: NoteDetailProps) {
  const colorIdx = subjectColorIndex(note.subject)

  // Very light Markdown rendering: headings + bold only
  const renderBody = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (/^###\s/.test(line))  return <h4 key={i} className={styles.noteH4}>{line.replace(/^###\s/, '')}</h4>
      if (/^##\s/.test(line))   return <h3 key={i} className={styles.noteH3}>{line.replace(/^##\s/, '')}</h3>
      if (/^#\s/.test(line))    return <h2 key={i} className={styles.noteH2}>{line.replace(/^#\s/, '')}</h2>
      if (/^---$/.test(line))   return <hr key={i} className={styles.noteDivider} />
      if (line.trim() === '')   return <div key={i} className={styles.noteBlankLine} />

      // Bold: **text**
      const parts = line.split(/(\*\*[^*]+\*\*)/)
      return (
        <p key={i} className={styles.noteLine}>
          {parts.map((part, j) =>
            /^\*\*.*\*\*$/.test(part)
              ? <strong key={j}>{part.replace(/\*\*/g, '')}</strong>
              : part
          )}
        </p>
      )
    })
  }

  return (
    <div className={styles.noteDetail}>
      <div className={styles.noteDetailHeader}>
        <div className={styles.noteDetailMeta}>
          <h2 className={styles.noteDetailTitle}>{note.title}</h2>
          <div className={styles.noteDetailSubMeta}>
            <Badge label={note.subject} variant="subject" colorIndex={colorIdx} />
            <span className={styles.noteDetailDate}>
              Updated {new Date(note.updatedAt).toLocaleDateString('en-US', {
                year: 'numeric', month: 'long', day: 'numeric'
              })}
            </span>
          </div>
        </div>
        <div className={styles.noteDetailActions}>
          <Button variant="secondary" size="small" onClick={() => onEdit(note)}>✏️ Edit</Button>
          <Button variant="danger"    size="small" onClick={() => onDelete(note.id)}>🗑️ Delete</Button>
        </div>
      </div>
      <div className={styles.noteDetailBody}>
        {renderBody(note.body)}
      </div>
    </div>
  )
}
