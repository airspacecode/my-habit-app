import { useState } from 'react'
import type { FormEvent } from 'react'
import type { HabitInput } from '../types'

const COLOR_CHOICES = ['#2563eb', '#0ea5e9', '#0891b2', '#22c55e', '#eab308', '#f97316', '#ec4899']

type HabitFormProps = {
  onSubmit: (input: HabitInput) => void
}

export const HabitForm = ({ onSubmit }: HabitFormProps) => {
  const [name, setName] = useState('')
  const [targetPerWeek, setTargetPerWeek] = useState(5)
  const [color, setColor] = useState(COLOR_CHOICES[0])
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!name.trim()) {
      setError('Give your habit a name to track it.')
      return
    }

    onSubmit({
      name: name.trim(),
      targetPerWeek,
      color,
    })

    setName('')
    setTargetPerWeek(5)
    setColor(COLOR_CHOICES[0])
    setError('')
  }

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <div className="habit-form__header">
        <div>
          <h2>Create a habit</h2>
          <p>Decide what you want to be consistent with, then log completions each day.</p>
        </div>
        <button type="submit" className="primary">
          Save habit
        </button>
      </div>

      <div className="field-grid">
        <label className="field">
          <span>Habit name</span>
          <input
            id="habit-name"
            name="habit-name"
            placeholder="Drink water, read, meditate..."
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Weekly target: {targetPerWeek}x</span>
          <input
            type="range"
            min={1}
            max={7}
            value={targetPerWeek}
            onChange={(event) => setTargetPerWeek(Number(event.target.value))}
          />
          <small>Aim to complete this habit at least this many times per week.</small>
        </label>

        <fieldset className="field colors">
          <legend>Color</legend>
          <div className="color-choices">
            {COLOR_CHOICES.map((choice) => (
              <label
                key={choice}
                style={{ backgroundColor: choice }}
                className={color === choice ? 'color-option selected' : 'color-option'}
              >
                <input
                  type="radio"
                  name="habit-color"
                  value={choice}
                  checked={color === choice}
                  onChange={() => setColor(choice)}
                />
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {error && <p className="form-error">{error}</p>}
    </form>
  )
}
