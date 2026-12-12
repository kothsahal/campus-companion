import type { Task } from '../../types/task'
import { PriorityBadge } from '../../components/Badge'
import styles from './dashboard.module.css'

interface UpcomingTaskListProps {
  tasks: Task[]
}

function isOverdue(dueDate: string): boolean {
  return new Date(dueDate) < new Date(new Date().toDateString())
}

function formatDueDate(dueDate: string): string {
  const due  = new Date(dueDate)
  const today = new Date(new Date().toDateString())
  const diff  = Math.round((due.getTime() - today.getTime()) / 86_400_000)

  if (diff < 0)  return `${Math.abs(diff)} day${Math.abs(diff) !== 1 ? 's' : ''} overdue`
  if (diff === 0) return 'Due today'
  if (diff === 1) return 'Due tomorrow'
  return `Due in ${diff} days`
}

export function UpcomingTaskList({ tasks }: UpcomingTaskListProps) {
  const sorted = [...tasks]
    .filter(t => t.status === 'pending')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5)

  if (sorted.length === 0) return null

  return (
    <ul className={styles.upcomingList}>
      {sorted.map(task => {
        const overdue = isOverdue(task.dueDate)
        return (
          <li key={task.id} className={[styles.upcomingItem, overdue ? styles.overdue : ''].filter(Boolean).join(' ')}>
            <div className={[styles.overdueBar, overdue ? styles.overdueBarVisible : ''].filter(Boolean).join(' ')} />
            <div className={styles.upcomingContent}>
              <div className={styles.upcomingTop}>
                <span className={styles.upcomingTitle}>{task.title}</span>
                <PriorityBadge priority={task.priority} />
              </div>
              <div className={styles.upcomingMeta}>
                <span className={styles.upcomingSubject}>{task.subject}</span>
                <span className={[styles.upcomingDue, overdue ? styles.overdueDue : ''].filter(Boolean).join(' ')}>
                  {overdue ? '⚠️ ' : '📅 '}
                  {formatDueDate(task.dueDate)}
                </span>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
