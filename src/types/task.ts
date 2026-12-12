export type Priority = 'High' | 'Medium' | 'Low'
export type TaskStatus = 'pending' | 'completed'

export interface Task {
  id: string
  title: string
  subject: string
  dueDate: string      // ISO 8601 date 'YYYY-MM-DD'
  priority: Priority
  status: TaskStatus
  description?: string
  createdAt: string    // ISO 8601
  updatedAt: string    // ISO 8601
}

export interface TaskFormValues {
  title: string
  subject: string
  dueDate: string
  priority: Priority
  description?: string
}
