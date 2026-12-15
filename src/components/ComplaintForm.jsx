import { useState } from 'react'
import { CATEGORIES, PRIORITIES, validate } from '../complaints.js'
import Field from './Field.jsx'

const EMPTY = { room: '', category: '', description: '', priority: 'Medium' }

export default function ComplaintForm({ onAdd }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  // One handler for all fields: the input's name tells us which value to change.
  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value })
    setSaved(false)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate(values)
    const isValid = Object.keys(found).length === 0
    setErrors(found)
    setSaved(isValid)
    if (isValid) {
      onAdd({ ...values, room: values.room.trim().toUpperCase() })
      setValues(EMPTY)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Raise a complaint</h2>
      <div className="panel form">
        <Field label="Room number" error={errors.room}>
          <input name="room" value={values.room} onChange={handleChange} />
        </Field>
        <Field label="Category" error={errors.category}>
          <select name="category" value={values.category} onChange={handleChange}>
            <option value="">Choose one</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="What is wrong?" error={errors.description}>
          <textarea name="description" value={values.description} onChange={handleChange} rows={4} maxLength={200} />
        </Field>
        <Field label="Priority">
          <select name="priority" value={values.priority} onChange={handleChange}>
            {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </Field>
        {/* Ignore the 2nd click of a double-click, because the form is already empty by then. */}
        <button className="primary" onClick={(e) => e.detail > 1 && e.preventDefault()}>Submit complaint</button>
        <p className="saved" role="status">{saved && 'Complaint submitted.'}</p>
      </div>
    </form>
  )
}
