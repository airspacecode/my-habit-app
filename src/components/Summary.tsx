import type { Habit } from '../types'
import type { DateBucket } from '../utils/habits'
import { calculateStreak, countCompletions } from '../utils/habits'

type SummaryProps = {
  habits: Habit[]
  dateBuckets: DateBucket[]
}

export const Summary = ({ habits, dateBuckets }: SummaryProps) => {
  const todayBucket = dateBuckets[dateBuckets.length - 1]
  const todayKey = todayBucket?.key
  const completedToday = todayKey ? habits.filter((habit) => habit.logs[todayKey]).length : 0
  const weeklyKeys = dateBuckets.map((bucket) => bucket.key)

  const averageWeeklyProgress =
    habits.length === 0
      ? 0
      : Math.round(
          (habits.reduce((sum, habit) => {
            if (habit.targetPerWeek === 0) {
              return sum
            }

            const completions = countCompletions(habit, weeklyKeys)
            return sum + Math.min(1, completions / habit.targetPerWeek)
          }, 0) /
            habits.length) *
            100,
        )

  const bestStreak = habits.reduce((best, habit) => Math.max(best, calculateStreak(habit)), 0)

  return (
    <section className="summary-grid">
      <article className="summary-card">
        <span>Active habits</span>
        <strong>{habits.length}</strong>
      </article>

      <article className="summary-card">
        <span>Completed today ({todayBucket?.label ?? '—'})</span>
        <strong>{completedToday}</strong>
      </article>

      <article className="summary-card">
        <span>Avg. weekly goal met</span>
        <strong>{averageWeeklyProgress}%</strong>
      </article>

      <article className="summary-card">
        <span>Best streak</span>
        <strong>{bestStreak} days</strong>
      </article>
    </section>
  )
}

