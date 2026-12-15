import { sortComplaints } from '../complaints.js'
import ComplaintCard from './ComplaintCard.jsx'

export default function ComplaintList({ title, complaints, onMove }) {
  return (
    <section>
      <h2>{title}</h2>
      <ul className="panel">
        {sortComplaints(complaints).map((c) => <ComplaintCard key={c.id} complaint={c} onMove={onMove} />)}
        {complaints.length === 0 && <li className="empty">No complaints to show.</li>}
      </ul>
    </section>
  )
}
