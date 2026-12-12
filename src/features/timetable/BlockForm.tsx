import { useState } from 'react'
import type { BlockFormValues } from '../../types/timetable'
import { Button } from '../../components/Button'
import styles from './timetable.module.css'

interface BlockFormProps {
  initialValues?: BlockFormValues
  onSubmit: (values: BlockFormValues) => void
  onCancel: () => void
  onDelete?: () => void
}

const PRESET_COLOURS = [
  '#6366f1', '#06b6d4', '#f59e0b', '#ec4899',
  '#22c55e', '#8b5cf6', '#ef4444', '#14b8a6',
]

export function BlockForm({ initialValues, onSubmit, onCancel, onDelete }: BlockFormProps) {
  const [subject, setSubject] = useState(initialValues?.subject ?? '')
  const [label,   setLabel]   = useState(initialValues?.label   ?? '')
  const [colour,  setColour]  = useState(initialValues?.colour  ?? '#6366f1')
  const [subjectError, setSubjectError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!subject.trim()) {
      setSubjectError('Subject name is required.')
      return
    }
    onSubmit({ subject: subject.trim(), label: label.trim() || subject.trim(), colour })
  }

  return (
    <form onSubmit={handleSubmit} className={styles.blockForm}>
      <div className={styles.field}>
        <label className="label-text" htmlFor="block-subject">Subject *</label>
        <input
          id="block-subject"
          type="text"
          className={[styles.input, subjectError ? styles.inputError : ''].filter(Boolean).join(' ')}
          value={subject}
          onChange={e => { setSubject(e.target.value); setSubjectError('') }}
          placeholder="e.g. Mathematics"
          autoFocus
        />
        {subjectError && <span className="error-text">⚠ {subjectError}</span>}
      </div>

      <div className={styles.field}>
        <label className="label-text" htmlFor="block-label">Label</label>
        <input
          id="block-label"
          type="text"
          className={styles.input}
          value={label}
          onChange={e => setLabel(e.target.value)}
          placeholder="e.g. Calculus Lecture, Self-Study"
        />
      </div>

      <div className={styles.field}>
        <label className="label-text">Colour</label>
        <div className={styles.colourGrid}>
          {PRESET_COLOURS.map(c => (
            <button
              key={c}
              type="button"
              className={[styles.colourSwatch, colour === c ? styles.colourSelected : ''].filter(Boolean).join(' ')}
              style={{ background: c }}
              onClick={() => setColour(c)}
              aria-label={`Select colour ${c}`}
            />
          ))}
          <input
            type="color"
            className={styles.colourPicker}
            value={colour}
            onChange={e => setColour(e.target.value)}
            title="Custom colour"
          />
        </div>
      </div>

      <div className={[styles.formActions, onDelete ? styles.formActionsWithDelete : ''].filter(Boolean).join(' ')}>
        {onDelete && (
          <Button type="button" variant="danger" size="small" onClick={onDelete}>
            Delete
          </Button>
        )}
        <div style={{ display: 'flex', gap: 'var(--space-2)', marginLeft: 'auto' }}>
          <Button type="button" variant="ghost" size="medium" onClick={onCancel}>Cancel</Button>
          <Button type="submit" variant="primary" size="medium">
            {initialValues ? 'Update' : 'Add Block'}
          </Button>
        </div>
      </div>
    </form>
  )
}
