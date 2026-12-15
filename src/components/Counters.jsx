import { STATUSES } from '../complaints.js'

export default function Counters({ complaints }) {
  return (
    <div className="counters">
      {STATUSES.map((status) => (
        <p key={status} data-status={status}>
          <strong>{complaints.filter((c) => c.status === status).length}</strong> {status}
        </p>
      ))}
    </div>
  )
}
