import { describe, expect, it } from 'vitest'
import type { Habit } from '../types'
import { calculateStreak, getDateKey, getRecentDates } from './habits'

describe('getDateKey', () => {
  it('formats a date as YYYY-MM-DD', () => {
    const key = getDateKey(new Date('2024-01-05T19:00:00Z'))
    expect(key).toEqual('2024-01-05')
  })
})

describe('getRecentDates', () => {
  it('returns ordered buckets ending at provided date', () => {
    const result = getRecentDates(3, new Date('2024-02-10T12:00:00Z'))
    expect(result).toHaveLength(3)
    expect(result.map((bucket) => bucket.key)).toEqual(['2024-02-08', '2024-02-09', '2024-02-10'])
  })
})

describe('calculateStreak', () => {
  it('counts consecutive completions ending today', () => {
    const habit: Habit = {
      id: '1',
      name: 'Read',
      color: '#000',
      targetPerWeek: 5,
      createdAt: new Date('2024-01-01').toISOString(),
      logs: {
        '2024-03-10': true,
        '2024-03-11': true,
        '2024-03-12': true,
        '2024-03-14': true,
      },
    }

    const streak = calculateStreak(habit, new Date('2024-03-12T10:00:00Z'))
    expect(streak).toEqual(3)
  })
})

