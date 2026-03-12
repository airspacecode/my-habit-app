import { useMemo } from 'react'
import './App.css'
import { HabitForm } from './components/HabitForm'
import { HabitList } from './components/HabitList'
import { Summary } from './components/Summary'
import { useHabits } from './hooks/useHabits'
import { getRecentDates } from './utils/habits'

function App() {
  const { habits, addHabit, removeHabit, toggleCompletion } = useHabits()
  const dateBuckets = useMemo(() => getRecentDates(7), [])

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Habit tracker</p>
          <h1>Daily Rituals</h1>
          <p className="lede">Stay consistent with the habits that matter most.</p>
        </div>
      </header>

      <Summary habits={habits} dateBuckets={dateBuckets} />

      <section className="panel">
        <HabitForm onSubmit={addHabit} />
      </section>

      <HabitList habits={habits} dateBuckets={dateBuckets} onToggle={toggleCompletion} onRemove={removeHabit} />
    </div>
  )
}

export default App
