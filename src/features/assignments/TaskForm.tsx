import { useState } from 'react'
import type { Task, TaskFormValues, Priority } from '../../types/task'
import { Button } from '../../components/Button'
import styles from './assignments.module.css'

interface TaskFormProps {
  initialValues?: Partial<Task>
  onSubmit: (values: TaskFormValues) => void
  onCancel: () => void
}

interface FormErrors {
  title?: string
  dueDate?: string
}

const PRIORITIES: Priority[] = ['High', 'Medium', 'Low']

export function TaskForm({ initialValues, onSubmit, onCancel }: TaskFormProps) {
  const [title,       setTitle]       = useState(initialValues?.title       ?? '')
  const [subject,     setSubject]     = useState(initialValues?.subject     ?? '')
  const [dueDate,     setDueDate]     = useState(initialValues?.dueDate     ?? '')
  const [priority,    setPriority]    = useState<Priority>(initialValues?.priority ?? 'Medium')
  const [description, setDescription] = useState(initialValues?.description ?? '')
  const [errors,      setErrors]      = useState<FormErrors>({})

  const validate = (): boolean => {
    const newErrors: FormErrors = {}
    if (!title.trim())   newErrors.title   = 'Task title is required.'
    if (!dueDate.trim()) newErrors.dueDate = 'Due date is required.'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      title:       title.trim(),
      subject:     subject.trim() || 'General',
      dueDate,
      priority,
      description: description.trim() || undefined,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      {/* Title */}
      <div className={styles.field}>
        <label className="label-text" htmlFor="task-title">Title *</label>
        <input
          id="task-title"
          type="text"
          className={[styles.input, errors.title ? styles.inputError : ''].filter(Boolean).join(' ')}
          value={title}
          onChange={e => { setTitle(e.target.value); setErrors(prev => ({ ...prev, title: undefined })) }}
          placeholder="e.g. Calculus Problem Set Chapter 7"
          autoFocus
        />
        {errors.title && <span className="error-text">⚠ {errors.title}</span>}
      </div>

      {/* Subject */}
      <div className={styles.field}>
        <label className="label-text" htmlFor="task-subject">Subject</label>
        <input
          id="task-subject"
          type="text"
          className={styles.input}
          value={subject}
          onChange={e => setSubject(e.target.value)}
          placeholder="e.g. Mathematics, Computer Science"
        />
      </div>

      {/* Due date + Priority row */}
      <div className={styles.row}>
        <div className={styles.field}>
          <label className="label-text" htmlFor="task-due">Due Date *</label>
          <input
            id="task-due"
            type="date"
            className={[styles.input, errors.dueDate ? styles.inputError : ''].filter(Boolean).join(' ')}
            value={dueDate}
            onChange={e => { setDueDate(e.target.value); setErrors(prev => ({ ...prev, dueDate: undefined })) }}
          />
          {errors.dueDate && <span className="error-text">⚠ {errors.dueDate}</span>}
        </div>

        <div className={styles.field}>
          <label className="label-text">Priority</label>
          <div className={styles.priorityGroup}>
            {PRIORITIES.map(p => (
              <button
                key={p}
                type="button"
                className={[styles.priorityBtn, styles[`priority${p}`], priority === p ? styles.priorityActive : ''].filter(Boolean).join(' ')}
                onClick={() => setPriority(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Description */}
      <div className={styles.field}>
        <label className="label-text" htmlFor="task-desc">Description (optional)</label>
        <textarea
          id="task-desc"
          className={[styles.input, styles.textarea].join(' ')}
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Any extra notes or instructions…"
          rows={3}
        />
      </div>

      {/* Actions */}
      <div className={styles.formActions}>
        <Button type="button" variant="ghost" size="medium" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary" size="medium">
          {initialValues ? 'Save Changes' : 'Add Task'}
        </Button>
      </div>
    </form>
  )
}
