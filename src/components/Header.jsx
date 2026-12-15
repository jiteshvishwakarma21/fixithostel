export default function Header({ view, onViewChange }) {
  return (
    <header className="header">
      <h1>FixItHostel</h1>
      <nav>
        {['Resident', 'Maintenance'].map((name) => (
          <button key={name} aria-current={view === name} onClick={() => onViewChange(name)}>{name}</button>
        ))}
      </nav>
    </header>
  )
}
