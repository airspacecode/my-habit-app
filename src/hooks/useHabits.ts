import { useEffect, useMemo, useState } from 'react'
import type { Habit, HabitInput } from '../types'

const STORAGE_KEY = 'habit-tracker:v1'

const isBrowser = () => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'

const loadHabits = (): Habit[] => {
  if (!isBrowser()) {
    return []
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return []
    }

    return JSON.parse(raw) as Habit[]
  } catch {
    return []
  }
}

const persistHabits = (habits: Habit[]) => {
  if (!isBrowser()) {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
}

const generateId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `habit-${Math.random().toString(36).slice(2, 9)}`

export const useHabits = () => {
  const [habits, setHabits] = useState<Habit[]>(() => loadHabits())

  useEffect(() => {
    persistHabits(habits)
  }, [habits])

  const addHabit = (input: HabitInput) => {
    setHabits((current) => [
      ...current,
      {
        id: generateId(),
        name: input.name.trim(),
        color: input.color,
        targetPerWeek: input.targetPerWeek,
        createdAt: new Date().toISOString(),
        logs: {},
      },
    ])
  }

  const removeHabit = (habitId: string) => {
    setHabits((current) => current.filter((habit) => habit.id !== habitId))
  }

  const toggleCompletion = (habitId: string, dateKey: string) => {
    setHabits((current) =>
      current.map((habit) => {
        if (habit.id !== habitId) {
          return habit
        }

        const nextLogs = { ...habit.logs }
        if (nextLogs[dateKey]) {
          delete nextLogs[dateKey]
        } else {
          nextLogs[dateKey] = true
        }

        return { ...habit, logs: nextLogs }
      }),
    )
  }

  return useMemo(
    () => ({
      habits,
      addHabit,
      removeHabit,
      toggleCompletion,
    }),
    [habits],
  )
}

