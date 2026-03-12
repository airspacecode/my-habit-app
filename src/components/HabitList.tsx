import type { Habit } from '../types'
import type { DateBucket } from '../utils/habits'
import { HabitCard } from './HabitCard'

type HabitListProps = {
  habits: Habit[]
  dateBuckets: DateBucket[]
  onToggle: (habitId: string, dateKey: string) => void
  onRemove: (habitId: string) => void
}

export const HabitList = ({ habits, dateBuckets, onToggle, onRemove }: HabitListProps) => {
  if (habits.length === 0) {
    return (
      <section className="panel empty-state">
        <h2>No habits yet</h2>
        <p>Start by defining a habit above. We will keep your data in this browser.</p>
      </section>
    )
  }

  return (
    <section className="habit-list">
      {habits.map((habit) => (
        <HabitCard key={habit.id} habit={habit} dateBuckets={dateBuckets} onToggle={onToggle} onRemove={onRemove} />
      ))}
    </section>
  )
}

