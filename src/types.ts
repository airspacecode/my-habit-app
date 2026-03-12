export type Habit = {
  id: string
  name: string
  color: string
  targetPerWeek: number
  createdAt: string
  logs: Record<string, boolean>
}

export type HabitInput = {
  name: string
  color: string
  targetPerWeek: number
}

