import { useState } from 'react'
import { CATEGORIES, PRIORITIES, STATUSES } from '../complaints.js'
import ComplaintList from './ComplaintList.jsx'
import Field from './Field.jsx'

const OPTIONS = { category: CATEGORIES, status: STATUSES, priority: PRIORITIES }

export default function MaintenanceView({ complaints, onMove }) {
  const [filters, setFilters] = useState({ category: '', status: '', priority: '' })

  // An empty filter means "All", so it lets every complaint through.
  const visible = complaints.filter(
    (c) =>
      (!filters.category || c.category === filters.category) &&
      (!filters.status || c.status === filters.status) &&
      (!filters.priority || c.priority === filters.priority),
  )

  return (
    <>
      <div className="filters">
        {Object.keys(OPTIONS).map((name) => (
          <Field key={name} label={name}>
            <select value={filters[name]} onChange={(e) => setFilters({ ...filters, [name]: e.target.value })}>
              <option value="">All</option>
              {OPTIONS[name].map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        ))}
      </div>
      <ComplaintList title="Work list" complaints={visible} onMove={onMove} />
    </>
  )
}
