import styles from './Badge.module.css'
import type { Priority } from '../../types/task'

type BadgeVariant = 'priority-high' | 'priority-medium' | 'priority-low' | 'subject' | 'status-pending' | 'status-completed' | 'default'

interface BadgeProps {
  label: string
  variant?: BadgeVariant
  /** For subject badges, cycles through colour palette by index */
  colorIndex?: number
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const variant: BadgeVariant =
    priority === 'High'   ? 'priority-high' :
    priority === 'Medium' ? 'priority-medium' :
    'priority-low'
  return <Badge label={priority} variant={variant} />
}

export function StatusBadge({ status }: { status: 'pending' | 'completed' }) {
  return (
    <Badge
      label={status === 'completed' ? 'Completed' : 'Pending'}
      variant={status === 'completed' ? 'status-completed' : 'status-pending'}
    />
  )
}

export function Badge({ label, variant = 'default', colorIndex = 0 }: BadgeProps) {
  const idx = ((colorIndex % 6) + 1) as 1|2|3|4|5|6
  const isSubject = variant === 'subject'

  return (
    <span
      className={[styles.badge, styles[variant], isSubject ? styles[`subject${idx}`] : ''].filter(Boolean).join(' ')}
    >
      {label}
    </span>
  )
}

/** Deterministically assign a colour index from a subject string */
export function subjectColorIndex(subject: string): number {
  let hash = 0
  for (let i = 0; i < subject.length; i++) {
    hash = (hash * 31 + subject.charCodeAt(i)) >>> 0
  }
  return hash % 6
}
