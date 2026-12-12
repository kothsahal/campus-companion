import { useState } from 'react'
import type { Note, NoteFormValues } from '../../types/note'
import { Button } from '../../components/Button'
import styles from './notes.module.css'

interface NoteFormProps {
  initialValues?: Partial<Note>
  onSubmit: (values: NoteFormValues) => void
  onCancel: () => void
}

interface FormErrors { title?: string; body?: string }

export function NoteForm({ initialValues, onSubmit, onCancel }: NoteFormProps) {
  const [title,   setTitle]   = useState(initialValues?.title   ?? '')
  const [body,    setBody]    = useState(initialValues?.body    ?? '')
  const [subject, setSubject] = useState(initialValues?.subject ?? '')
  const [errors,  setErrors]  = useState<FormErrors>({})

  const validate = (): boolean => {
    const e: FormErrors = {}
    if (!title.trim()) e.title = 'Note title is required.'
    if (!body.trim())  e.body  = 'Note content is required.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit({ title: title.trim(), body: body.trim(), subject: subject.trim() || 'General' })
  }

  return (
    <form onSubmit={handleSubmit} className={styles.noteForm}>
      <div className={styles.field}>
        <label className="label-text" htmlFor="note-title">Title *</label>
        <input
          id="note-title"
          type="text"
          className={[styles.input, errors.title ? styles.inputError : ''].filter(Boolean).join(' ')}
          value={title}
          onChange={e => { setTitle(e.target.value); setErrors(p => ({ ...p, title: undefined })) }}
          placeholder="e.g. Big O Notation Cheat Sheet"
          autoFocus
        />
        {errors.title && <span className="error-text">⚠ {errors.title}</span>}
      </div>

      <div className={styles.field}>
        <label className="label-text" htmlFor="note-subject">Subject</label>
        <input
          id="note-subject"
          type="text"
          className={styles.input}
          value={subject}
          onChange={e => setSubject(e.target.value)}
          placeholder="e.g. Computer Science, Mathematics"
        />
      </div>

      <div className={styles.field}>
        <label className="label-text" htmlFor="note-body">Content *</label>
        <textarea
          id="note-body"
          className={[styles.input, styles.bodyTextarea, errors.body ? styles.inputError : ''].filter(Boolean).join(' ')}
          value={body}
          onChange={e => { setBody(e.target.value); setErrors(p => ({ ...p, body: undefined })) }}
          placeholder="Write your notes here…"
          rows={10}
        />
        {errors.body && <span className="error-text">⚠ {errors.body}</span>}
      </div>

      <div className={styles.formActions}>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">
          {initialValues?.id ? 'Save Changes' : 'Add Note'}
        </Button>
      </div>
    </form>
  )
}
