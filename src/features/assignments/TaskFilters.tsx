import type { Priority, TaskStatus } from '../../types/task'
import styles from './assignments.module.css'

export interface TaskFiltersState {
  subject:  string
  priority: Priority | 'All'
  status:   TaskStatus | 'All'
}

interface TaskFiltersProps {
  filters: TaskFiltersState
  subjects: string[]
  onChange: (filters: TaskFiltersState) => void
}

export function TaskFilters({ filters, subjects, onChange }: TaskFiltersProps) {
  return (
    <div className={styles.filters}>
      {/* Search by subject */}
      <select
        className={styles.filterSelect}
        value={filters.subject}
        onChange={e => onChange({ ...filters, subject: e.target.value })}
        aria-label="Filter by subject"
      >
        <option value="">All Subjects</option>
        {subjects.map(s => <option key={s} value={s}>{s}</option>)}
      </select>

      {/* Priority */}
      <select
        className={styles.filterSelect}
        value={filters.priority}
        onChange={e => onChange({ ...filters, priority: e.target.value as Priority | 'All' })}
        aria-label="Filter by priority"
      >
        <option value="All">All Priorities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      {/* Status */}
      <select
        className={styles.filterSelect}
        value={filters.status}
        onChange={e => onChange({ ...filters, status: e.target.value as TaskStatus | 'All' })}
        aria-label="Filter by status"
      >
        <option value="All">All Status</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      {/* Reset */}
      {(filters.subject || filters.priority !== 'All' || filters.status !== 'All') && (
        <button
          className={styles.filterReset}
          onClick={() => onChange({ subject: '', priority: 'All', status: 'All' })}
        >
          ✕ Clear
        </button>
      )}
    </div>
  )
}
