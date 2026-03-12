import type { Habit } from '../types'
import type { DateBucket } from '../utils/habits'
import { calculateStreak, countCompletions } from '../utils/habits'

type HabitCardProps = {
  habit: Habit
  dateBuckets: DateBucket[]
  onToggle: (habitId: string, dateKey: string) => void
  onRemove: (habitId: string) => void
}

export const HabitCard = ({ habit, dateBuckets, onToggle, onRemove }: HabitCardProps) => {
  const weeklyKeys = dateBuckets.map((bucket) => bucket.key)
  const weeklyCount = countCompletions(habit, weeklyKeys)
  const weeklyPercent =
    habit.targetPerWeek > 0 ? Math.min(100, Math.round((weeklyCount / habit.targetPerWeek) * 100)) : 0
  const streak = calculateStreak(habit)

  return (
    <article className="habit-card" style={{ borderColor: habit.color }}>
      <header>
        <div>
          <h3>{habit.name}</h3>
          <p>
            Target {habit.targetPerWeek}x / week · Active since {new Date(habit.createdAt).toLocaleDateString()}
          </p>
        </div>

        <button type="button" className="ghost" onClick={() => onRemove(habit.id)}>
          Remove
        </button>
      </header>

      <div className="habit-card__stats">
        <span>
          <strong>{weeklyCount}</strong> / {habit.targetPerWeek} this week
        </span>
        <span>
          <strong>{streak}</strong> day streak
        </span>
      </div>

      <div className="habit-card__grid">
        {dateBuckets.map((bucket) => {
          const done = Boolean(habit.logs[bucket.key])
          return (
            <button
              key={bucket.key}
              type="button"
              className={done ? 'day-pill completed' : 'day-pill'}
              onClick={() => onToggle(habit.id, bucket.key)}
              aria-pressed={done}
              title={`${bucket.label} – ${done ? 'completed' : 'pending'}`}
            >
              <span>{bucket.shortLabel}</span>
              <small>{bucket.date.getDate()}</small>
            </button>
          )
        })}
      </div>

      <div className="progress">
        <div className="progress__bar">
          <span style={{ width: `${weeklyPercent}%`, backgroundColor: habit.color }} />
        </div>
        <span className="progress__label">{weeklyPercent}% of weekly goal</span>
      </div>
    </article>
  )
}

