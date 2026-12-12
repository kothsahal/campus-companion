import type { View } from '../../components/Sidebar'
import { useTaskContext } from '../../contexts/TaskContext'
import { Button } from '../../components/Button'
import { EmptyState } from '../../components/EmptyState'
import { StatsCard } from './StatsCard'
import { UpcomingTaskList } from './UpcomingTaskList'
import styles from './dashboard.module.css'

const GREETINGS = [
  "Let's make today count! 💪",
  "You're doing great — keep it up! ✨",
  "Every task completed is a step forward. 🚀",
  "Focus, effort, success. You've got this! 🎯",
  "Small steps lead to big achievements. 🌟",
]

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function formatDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })
}

function daysUntil(dueDate: string): number {
  const due   = new Date(dueDate)
  const today = new Date(new Date().toDateString())
  return Math.round((due.getTime() - today.getTime()) / 86_400_000)
}

interface DashboardProps {
  onNavigate: (view: View) => void
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { tasks } = useTaskContext()

  const pending   = tasks.filter(t => t.status === 'pending')
  const completed = tasks.filter(t => t.status === 'completed')
  const dueIn7    = pending.filter(t => daysUntil(t.dueDate) >= 0 && daysUntil(t.dueDate) <= 7)
  const overdue   = pending.filter(t => daysUntil(t.dueDate) < 0)

  const motivational = GREETINGS[new Date().getDate() % GREETINGS.length]

  return (
    <div className={styles.dashboard}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.greeting}>{getGreeting()}, Student! 👋</h1>
          <p className={styles.date}>{formatDate()}</p>
          <p className={styles.motivational}>{motivational}</p>
        </div>
        <Button
          variant="primary"
          size="medium"
          icon="+"
          onClick={() => onNavigate('assignments')}
        >
          Add Task
        </Button>
      </div>

      {/* Stats row */}
      <div className={styles.statsGrid}>
        <StatsCard
          icon="📅"
          label="Due this week"
          value={dueIn7.length}
          accent="var(--color-primary)"
          sublabel={dueIn7.length === 1 ? 'task' : 'tasks'}
        />
        <StatsCard
          icon="📋"
          label="Pending tasks"
          value={pending.length}
          accent="var(--color-warning)"
          sublabel="to complete"
        />
        <StatsCard
          icon="✅"
          label="Completed"
          value={completed.length}
          accent="var(--color-success)"
          sublabel="tasks done"
        />
        <StatsCard
          icon="⚠️"
          label="Overdue"
          value={overdue.length}
          accent={overdue.length > 0 ? 'var(--color-danger)' : 'var(--color-success)'}
          sublabel={overdue.length > 0 ? 'need attention' : 'all on time!'}
        />
      </div>

      {/* Upcoming tasks */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Upcoming Tasks</h2>
          <Button variant="ghost" size="small" onClick={() => onNavigate('assignments')}>
            View all →
          </Button>
        </div>

        {pending.length === 0 ? (
          <EmptyState
            icon="🎉"
            title="All caught up!"
            message="You have no pending tasks. Add a new assignment to get started."
            actionLabel="Add your first task"
            onAction={() => onNavigate('assignments')}
          />
        ) : (
          <UpcomingTaskList tasks={tasks} />
        )}
      </div>

      {/* Quick links */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Quick Actions</h2>
        <div className={styles.quickActions}>
          {[
            { icon: '📋', label: 'View Assignments', view: 'assignments' as View },
            { icon: '📅', label: 'Open Timetable',   view: 'timetable'   as View },
            { icon: '📝', label: 'Browse Notes',      view: 'notes'       as View },
            { icon: '🤖', label: 'Ask AI Assistant',  view: 'assistant'   as View },
          ].map(({ icon, label, view }) => (
            <button key={view} className={styles.quickAction} onClick={() => onNavigate(view)}>
              <span className={styles.quickActionIcon}>{icon}</span>
              <span className={styles.quickActionLabel}>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
