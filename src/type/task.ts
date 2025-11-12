export type TaskStatus = "pending" | "completed"

export interface Task {
  id: string
  title: string
  description?: string
  endDate?: string
  status: TaskStatus
  createdAt?: Date
  updatedAt?: Date
}
