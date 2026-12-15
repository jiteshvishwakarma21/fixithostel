// Fixed lists and plain functions used by the components.

export const CATEGORIES = ['Electrical', 'Plumbing', 'Carpentry', 'Internet', 'Cleaning']
export const PRIORITIES = ['Low', 'Medium', 'High']
export const STATUSES = ['Open', 'In Progress', 'Resolved']

// Returns one message for each wrong field. An empty object means the form is valid.
export function validate({ room, category, description }) {
  const errors = {}
  if (!/^([A-Z]-)?\d{2,4}$/i.test(room.trim())) errors.room = 'Enter a room number like 204 or B-204.'
  if (!category) errors.category = 'Choose a category.'
  if (description.trim().length < 10) errors.description = 'Write at least 10 characters.'
  return errors
}

// High priority first. If the priority is the same, the oldest complaint comes first.
export function sortComplaints(list) {
  const rank = (c) => PRIORITIES.indexOf(c.priority)
  return [...list].sort((a, b) => rank(b) - rank(a) || a.createdAt - b.createdAt)
}
