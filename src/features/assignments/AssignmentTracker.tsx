import { useState, useMemo } from 'react'
import { useTaskContext } from '../../contexts/TaskContext'
import type { Task, TaskFormValues } from '../../types/task'
import { Button } from '../../components/Button'
import { Modal } from '../../components/Modal'
import { EmptyState } from '../../components/EmptyState'
import { TaskForm } from './TaskForm'
import { TaskCard } from './TaskCard'
import { TaskFilters } from './TaskFilters'
import type { TaskFiltersState } from './TaskFilters'
import styles from './assignments.module.css'

export function AssignmentTracker() {
  const { tasks, addTask, updateTask, deleteTask, toggleComplete } = useTaskContext()

  const [showAddModal,    setShowAddModal]    = useState(false)
  const [editingTask,     setEditingTask]     = useState<Task | null>(null)
  const [deletingTaskId,  setDeletingTaskId]  = useState<string | null>(null)
  const [filters, setFilters] = useState<TaskFiltersState>({ subject: '', priority: 'All', status: 'All' })

  const subjects = useMemo(() => [...new Set(tasks.map(t => t.subject))].sort(), [tasks])

  const filtered = useMemo(() => {
    return tasks.filter(t => {
      if (filters.subject  && t.subject  !== filters.subject)  return false
      if (filters.priority !== 'All' && t.priority !== filters.priority) return false
      if (filters.status   !== 'All' && t.status   !== filters.status)   return false
      return true
    })
  }, [tasks, filters])

  const pending   = filtered.filter(t => t.status === 'pending')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
  const completed = filtered.filter(t => t.status === 'completed')
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))

  const handleAdd = (values: TaskFormValues) => {
    addTask(values)
    setShowAddModal(false)
  }

  const handleEdit = (values: TaskFormValues) => {
    if (editingTask) {
      updateTask(editingTask.id, values)
      setEditingTask(null)
    }
  }

  const handleDelete = () => {
    if (deletingTaskId) {
      deleteTask(deletingTaskId)
      setDeletingTaskId(null)
    }
  }

  return (
    <div className={styles.tracker}>
      {/* Page header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className="page-title">Assignment Tracker</h1>
          <p className="page-subtitle">Manage your assignments, homework, and deadlines.</p>
        </div>
        <Button variant="primary" size="medium" icon="+" onClick={() => setShowAddModal(true)}>
          Add Task
        </Button>
      </div>

      {/* Filters */}
      {tasks.length > 0 && (
        <TaskFilters filters={filters} subjects={subjects} onChange={setFilters} />
      )}

      {/* Empty state */}
      {tasks.length === 0 && (
        <EmptyState
          icon="📋"
          title="No tasks yet"
          message="Add your first assignment to start tracking your academic work."
          actionLabel="Add Task"
          onAction={() => setShowAddModal(true)}
        />
      )}

      {/* Pending tasks */}
      {pending.length > 0 && (
        <section className={styles.taskSection}>
          <h2 className={styles.sectionTitle}>
            Pending <span className={styles.count}>{pending.length}</span>
          </h2>
          <div className={styles.taskList}>
            {pending.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onComplete={toggleComplete}
                onEdit={setEditingTask}
                onDelete={setDeletingTaskId}
              />
            ))}
          </div>
        </section>
      )}

      {/* Completed tasks */}
      {completed.length > 0 && (
        <section className={styles.taskSection}>
          <h2 className={styles.sectionTitle}>
            Completed <span className={styles.count}>{completed.length}</span>
          </h2>
          <div className={styles.taskList}>
            {completed.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onComplete={toggleComplete}
                onEdit={setEditingTask}
                onDelete={setDeletingTaskId}
              />
            ))}
          </div>
        </section>
      )}

      {/* No filter results */}
      {tasks.length > 0 && filtered.length === 0 && (
        <EmptyState
          icon="🔍"
          title="No matching tasks"
          message="No tasks match the current filters. Try changing or clearing your filters."
        />
      )}

      {/* Add modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Task">
        <TaskForm onSubmit={handleAdd} onCancel={() => setShowAddModal(false)} />
      </Modal>

      {/* Edit modal */}
      <Modal isOpen={!!editingTask} onClose={() => setEditingTask(null)} title="Edit Task">
        {editingTask && (
          <TaskForm
            initialValues={editingTask}
            onSubmit={handleEdit}
            onCancel={() => setEditingTask(null)}
          />
        )}
      </Modal>

      {/* Delete confirmation modal */}
      <Modal isOpen={!!deletingTaskId} onClose={() => setDeletingTaskId(null)} title="Delete Task" size="small">
        <p style={{ marginBottom: 'var(--space-6)', color: 'var(--color-text-secondary)' }}>
          Are you sure you want to delete this task? This action cannot be undone.
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
          <Button variant="ghost" onClick={() => setDeletingTaskId(null)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  )
}
