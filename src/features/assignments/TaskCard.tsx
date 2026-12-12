import type { Task } from '../../types/task'
import { PriorityBadge, Badge, subjectColorIndex } from '../../components/Badge'
import styles from './assignments.module.css'

interface TaskCardProps {
  task: Task
  onComplete: (id: string) => void
  onEdit:     (task: Task) => void
  onDelete:   (id: string) => void
}

function formatDueDate(dueDate: string): { label: string; overdue: boolean; today: boolean } {
  const due   = new Date(dueDate)
  const today = new Date(new Date().toDateString())
  const diff  = Math.round((due.getTime() - today.getTime()) / 86_400_000)

  if (diff < 0)  return { label: `${Math.abs(diff)}d overdue`, overdue: true,  today: false }
  if (diff === 0) return { label: 'Due today',                   overdue: false, today: true  }
  if (diff === 1) return { label: 'Due tomorrow',                overdue: false, today: false }
  return               { label: `${diff} days left`,            overdue: false, today: false }
}

export function TaskCard({ task, onComplete, onEdit, onDelete }: TaskCardProps) {
  const { label: dueLabel, overdue, today } = formatDueDate(task.dueDate)
  const isCompleted = task.status === 'completed'
  const colorIdx    = subjectColorIndex(task.subject)

  return (
    <div className={[
      styles.taskCard,
      isCompleted ? styles.taskCompleted : '',
      overdue     ? styles.taskOverdue   : '',
    ].filter(Boolean).join(' ')}>
      {/* Completion checkbox */}
      <button
        className={[styles.checkBtn, isCompleted ? styles.checkBtnDone : ''].filter(Boolean).join(' ')}
        onClick={() => onComplete(task.id)}
        aria-label={isCompleted ? 'Mark as pending' : 'Mark as complete'}
        title={isCompleted ? 'Mark as pending' : 'Mark as complete'}
      >
        {isCompleted ? '✓' : ''}
      </button>

      {/* Content */}
      <div className={styles.taskContent}>
        <div className={styles.taskTop}>
          <span className={[styles.taskTitle, isCompleted ? styles.taskTitleDone : ''].filter(Boolean).join(' ')}>
            {task.title}
          </span>
          <div className={styles.taskBadges}>
            <PriorityBadge priority={task.priority} />
          </div>
        </div>

        <div className={styles.taskMeta}>
          <Badge label={task.subject} variant="subject" colorIndex={colorIdx} />
          <span className={[
            styles.taskDue,
            overdue    ? styles.taskDueOverdue : '',
            today      ? styles.taskDueToday   : '',
          ].filter(Boolean).join(' ')}>
            {overdue ? '⚠️' : '📅'} {dueLabel}
          </span>
        </div>

        {task.description && !isCompleted && (
          <p className={styles.taskDescription}>{task.description}</p>
        )}
      </div>

      {/* Actions */}
      <div className={styles.taskActions}>
        <button className={styles.iconBtn} onClick={() => onEdit(task)} aria-label="Edit task" title="Edit">
          ✏️
        </button>
        <button className={styles.iconBtn} onClick={() => onDelete(task.id)} aria-label="Delete task" title="Delete">
          🗑️
        </button>
      </div>
    </div>
  )
}
