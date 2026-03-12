import type { Habit } from '../types'

export type DateBucket = {
  key: string
  date: Date
  label: string
  shortLabel: string
}

const pad = (value: number) => value.toString().padStart(2, '0')

export const getDateKey = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

const weekdayFormatter = new Intl.DateTimeFormat(undefined, { weekday: 'short' })
const monthFormatter = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' })

const buildDateBucket = (date: Date): DateBucket => ({
  key: getDateKey(date),
  date,
  label: `${weekdayFormatter.format(date)} · ${monthFormatter.format(date)}`,
  shortLabel: weekdayFormatter.format(date),
})

export const getRecentDates = (days: number, endDate = new Date()): DateBucket[] => {
  if (days < 1) {
    throw new Error('days must be greater than 0')
  }

  const end = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate())

  const buckets: DateBucket[] = []
  for (let i = days - 1; i >= 0; i -= 1) {
    const current = new Date(end)
    current.setDate(end.getDate() - i)
    buckets.push(buildDateBucket(current))
  }

  return buckets
}

export const countCompletions = (habit: Habit, dateKeys: string[]) =>
  dateKeys.reduce((total, key) => (habit.logs[key] ? total + 1 : total), 0)

export const calculateStreak = (habit: Habit, startDate = new Date()) => {
  const cursor = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate())
  let streak = 0

  while (habit.logs[getDateKey(cursor)]) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  return streak
}

