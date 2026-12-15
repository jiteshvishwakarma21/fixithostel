// Residents only read the card. The maintenance view also passes onMove, which shows the buttons.
export default function ComplaintCard({ complaint, onMove }) {
  const { id, room, category, description, priority, status, createdAt } = complaint
  const time = new Date(createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })

  // e.detail is the click count. Ignoring the 2nd click stops a double-click from skipping a status.
  const move = (step) => (e) => e.detail < 2 && onMove(id, step)

  return (
    <li className="card" data-status={status}>
      <p className="plate"><small>Room</small>{room}</p>
      <div>
        <p className="meta"><strong>{category}</strong> No. {id}, <span>{time}</span></p>
        <p className="description">{description}</p>
        <p className="tags">
          <span className="status">{status}</span>
          <span className={priority}>{priority} priority</span>
        </p>
      </div>
      {onMove && (
        <div className="actions">
          {status !== 'Open' && <button className="undo" onClick={move(-1)}>Undo</button>}
          {status !== 'Resolved' && (
            <button className="primary" onClick={move(1)}>{status === 'Open' ? 'Start work' : 'Mark resolved'}</button>
          )}
        </div>
      )}
    </li>
  )
}
