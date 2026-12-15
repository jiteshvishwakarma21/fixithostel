import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Counters from './components/Counters.jsx'
import ComplaintForm from './components/ComplaintForm.jsx'
import ComplaintList from './components/ComplaintList.jsx'
import MaintenanceView from './components/MaintenanceView.jsx'
import Tips from './components/Tips.jsx'
import { STATUSES } from './complaints.js'

export default function App() {
  const [view, setView] = useState('Resident')
  // Load saved complaints once, when the app starts.
  const [complaints, setComplaints] = useState(() => JSON.parse(localStorage.getItem('fixithostel')) || [])

  // Save the list every time it changes.
  useEffect(() => {
    localStorage.setItem('fixithostel', JSON.stringify(complaints))
  }, [complaints])

  function addComplaint(values) {
    const newComplaint = { ...values, id: complaints.length + 1, status: 'Open', createdAt: Date.now() }
    setComplaints([...complaints, newComplaint])
  }

  // step is +1 for the next status and -1 for undo.
  function moveStatus(id, step) {
    setComplaints(
      complaints.map((c) => (c.id === id ? { ...c, status: STATUSES[STATUSES.indexOf(c.status) + step] } : c)),
    )
  }

  return (
    <>
      <Header view={view} onViewChange={setView} />
      <main>
        <Counters complaints={complaints} />
        {view === 'Resident' ? (
          <div className="columns">
            <ComplaintForm onAdd={addComplaint} />
            <ComplaintList title="All complaints" complaints={complaints} />
          </div>
        ) : (
          <MaintenanceView complaints={complaints} onMove={moveStatus} />
        )}
        <Tips />
      </main>
    </>
  )
}
